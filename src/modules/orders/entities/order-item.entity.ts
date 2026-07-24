import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Order } from './order.entity';
import { CompanyProduct } from '../../products/entities/company-product.entity';

@Entity('mkf_order_item')
export class OrderItem extends BaseEntity {
  @ManyToOne(() => Order, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => CompanyProduct, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_product_id' })
  companyProduct: CompanyProduct;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ name: 'unit_price', type: 'decimal', precision: 12, scale: 2 })
  unitPrice: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  subtotal: string;
}
