import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from '../../companies/entities/company.entity';
import { ProductMaster } from './product-master.entity';

export enum CompanyProductStatus {
  PUBLISHED = 'published',
  DRAFT = 'draft',
  SUSPENDED = 'suspended',
  OUT_OF_STOCK = 'out_of_stock',
}

@Entity('mkf_company_product')
export class CompanyProduct extends BaseEntity {
  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @ManyToOne(() => ProductMaster, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product: ProductMaster;

  @Column({ name: 'external_url', nullable: true })
  externalUrl: string;

  @Column({
    type: 'enum',
    enum: CompanyProductStatus,
    default: CompanyProductStatus.DRAFT,
  })
  status: CompanyProductStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;
}
