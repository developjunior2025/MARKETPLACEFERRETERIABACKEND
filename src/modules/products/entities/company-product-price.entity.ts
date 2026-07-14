import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { CompanyProduct } from './company-product.entity';

@Entity('mkf_company_product_price')
export class CompanyProductPrice extends BaseEntity {
  @ManyToOne(() => CompanyProduct, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_product_id' })
  companyProduct: CompanyProduct;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  price: string;

  @Column({ default: 'USD' })
  currency: string;

  @Column({ name: 'valid_from', type: 'timestamp', nullable: true })
  validFrom: Date;

  @Column({ name: 'valid_to', type: 'timestamp', nullable: true })
  validTo: Date;
}
