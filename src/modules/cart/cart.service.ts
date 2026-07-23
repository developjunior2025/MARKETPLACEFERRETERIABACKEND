import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { ProductMaster } from '../products/entities/product-master.entity';
import { User } from '../users/entities/user.entity';
import { SyncCartDto } from './dto/sync-cart.dto';
import { CartItem } from './entities/cart-item.entity';
import { Cart } from './entities/cart.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private readonly cartItemRepository: Repository<CartItem>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(ProductMaster)
    private readonly productRepository: Repository<ProductMaster>,
  ) {}

  async getByUser(userId: number) {
    const cart = await this.getOrCreateCart(userId);
    const items = await this.cartItemRepository.find({
      where: { cart: { id: cart.id } },
      relations: { product: { category: true, subcategory: true, brand: true } },
      order: { createdAt: 'ASC' },
    });

    return {
      cartId: cart.id,
      userId,
      items,
    };
  }

  async syncCart(dto: SyncCartDto) {
    const cart = await this.getOrCreateCart(dto.userId);
    const existingItems = await this.cartItemRepository.find({
      where: { cart: { id: cart.id } },
      relations: { product: true },
    });

    await this.cartItemRepository.remove(existingItems);

    const products = dto.items.length
      ? await this.productRepository.findBy({
          id: In(dto.items.map((item) => item.productId)),
        })
      : [];

    const productMap = new Map(products.map((product) => [product.id, product]));

    const nextItems = dto.items.map((item) => {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new NotFoundException(`Producto ${item.productId} no encontrado para carrito`);
      }

      return this.cartItemRepository.create({
        cart: { id: cart.id },
        product: { id: product.id },
        quantity: item.quantity,
      });
    });

    if (nextItems.length > 0) {
      await this.cartItemRepository.save(nextItems);
    }

    return this.getByUser(dto.userId);
  }

  private async getOrCreateCart(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`Usuario ${userId} no encontrado`);
    }

    let cart = await this.cartRepository.findOne({
      where: { user: { id: userId } },
      relations: { user: true },
    });

    if (!cart) {
      cart = await this.cartRepository.save(
        this.cartRepository.create({ user: { id: userId } }),
      );
    }

    return cart;
  }
}
