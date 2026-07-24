import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Warehouse } from './warehouse.entity';
import { CompanyProduct } from '../../products/entities/company-product.entity';

@Entity('mkf_stock_level')
export class StockLevel extends BaseEntity {
  @ManyToOne(() => Warehouse, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: Warehouse;

  @ManyToOne(() => CompanyProduct, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_product_id' })
  companyProduct: CompanyProduct;

  @Column({ type: 'int', default: 0 })
  quantity: number;

  @Column({ name: 'min_threshold', type: 'int', default: 0 })
  minThreshold: number;
}
