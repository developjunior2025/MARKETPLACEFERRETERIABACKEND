import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    const totalAmount = dto.items
      .reduce((sum, item) => sum + Number(item.unitPrice) * item.quantity, 0)
      .toFixed(2);

    const order = await this.orderRepository.save(
      this.orderRepository.create({
        buyer: { id: dto.buyerUserId },
        company: { id: dto.companyId },
        currency: dto.currency ?? 'USD',
        totalAmount,
        placedAt: new Date(),
      }),
    );

    const items = dto.items.map((item) =>
      this.orderItemRepository.create({
        order: { id: order.id },
        companyProduct: { id: item.companyProductId },
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        subtotal: (Number(item.unitPrice) * item.quantity).toFixed(2),
      }),
    );
    await this.orderItemRepository.save(items);

    return this.findOne(order.id);
  }

  findAll(filters: { companyId?: number; buyerUserId?: number }): Promise<Order[]> {
    return this.orderRepository.find({
      where: {
        ...(filters.companyId ? { company: { id: filters.companyId } } : {}),
        ...(filters.buyerUserId ? { buyer: { id: filters.buyerUserId } } : {}),
      },
      relations: { buyer: true, company: true },
      order: { placedAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: { buyer: true, company: true },
    });
    if (!order) {
      throw new NotFoundException(`Orden ${id} no encontrada`);
    }
    return order;
  }

  listItems(orderId: number): Promise<OrderItem[]> {
    return this.orderItemRepository.find({
      where: { order: { id: orderId } },
      relations: { companyProduct: { product: true } },
    });
  }

  async update(id: number, dto: UpdateOrderDto): Promise<Order> {
    const order = await this.findOne(id);
    Object.assign(order, dto);
    if (dto.status === OrderStatus.DELIVERED) {
      order.deliveredAt = new Date();
    }
    return this.orderRepository.save(order);
  }

  async getCompanyStats(companyId: number) {
    const orders = await this.orderRepository.find({
      where: { company: { id: companyId } },
    });

    const items = orders.length
      ? await this.orderItemRepository
          .createQueryBuilder('item')
          .innerJoin('item.order', 'order')
          .leftJoinAndSelect('item.companyProduct', 'companyProduct')
          .leftJoinAndSelect('companyProduct.product', 'product')
          .where('order.company_id = :companyId', { companyId })
          .getMany()
      : [];

    const totalSales = orders.reduce((sum, order) => sum + Number(order.totalAmount), 0);
    const averageTicket = orders.length ? totalSales / orders.length : 0;

    const productTotals = new Map<number, { name: string; unitsSold: number }>();
    for (const item of items) {
      const productId = item.companyProduct?.product?.id;
      if (!productId) continue;
      const current = productTotals.get(productId) ?? {
        name: item.companyProduct.product.name,
        unitsSold: 0,
      };
      current.unitsSold += item.quantity;
      productTotals.set(productId, current);
    }

    const topProducts = [...productTotals.values()]
      .sort((a, b) => b.unitsSold - a.unitsSold)
      .slice(0, 10);

    return {
      totalSales: totalSales.toFixed(2),
      totalOrders: orders.length,
      averageTicket: averageTicket.toFixed(2),
      topProducts,
    };
  }
}
