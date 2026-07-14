import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { ProductMaster } from './product-master.entity';

export enum FurApprovalStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Entity('mkf_fur_product')
export class FurProduct extends BaseEntity {
  @OneToOne(() => ProductMaster, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product: ProductMaster;

  @Column({ name: 'fur_code', unique: true })
  furCode: string;

  @Column({ name: 'origin_country', nullable: true })
  originCountry: string;

  @Column({ name: 'warranty_months', nullable: true })
  warrantyMonths: number;

  @Column({ type: 'json', nullable: true })
  certifications: string[];

  @Column({
    name: 'quality_score',
    type: 'decimal',
    precision: 5,
    scale: 2,
    nullable: true,
  })
  qualityScore: string;

  @Column({
    name: 'approval_status',
    type: 'enum',
    enum: FurApprovalStatus,
    default: FurApprovalStatus.PENDING,
  })
  approvalStatus: FurApprovalStatus;

  @Column({ name: 'approved_at', type: 'timestamp', nullable: true })
  approvedAt: Date;
}
