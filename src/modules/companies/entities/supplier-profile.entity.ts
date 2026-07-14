import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from './company.entity';

@Entity('mkf_supplier_profile')
export class SupplierProfile extends BaseEntity {
  @OneToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ name: 'supplier_category', nullable: true })
  supplierCategory: string;

  @Column({
    name: 'min_order_value',
    type: 'decimal',
    precision: 12,
    scale: 2,
    nullable: true,
  })
  minOrderValue: string;

  @Column({ name: 'lead_time_days', nullable: true })
  leadTimeDays: number;

  @Column({ name: 'export_capability', default: false })
  exportCapability: boolean;
}
