import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { ProductMaster } from '../../products/entities/product-master.entity';
import { Cart } from './cart.entity';

@Entity('mkf_cart_item')
export class CartItem extends BaseEntity {
  @ManyToOne(() => Cart, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cart_id' })
  cart: Cart;

  @ManyToOne(() => ProductMaster, { nullable: false })
  @JoinColumn({ name: 'product_id' })
  product: ProductMaster;

  @Column({ type: 'int', default: 1 })
  quantity: number;
}
