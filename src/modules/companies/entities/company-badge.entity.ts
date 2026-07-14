import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from './company.entity';

export enum BadgeType {
  VERIFIED = 'verified',
  FEATURED = 'featured',
  PREMIUM = 'premium',
  TOP_RATED = 'top_rated',
}

@Entity('mkf_company_badge')
export class CompanyBadge extends BaseEntity {
  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ name: 'badge_type', type: 'enum', enum: BadgeType })
  badgeType: BadgeType;

  @Column({ name: 'assigned_at', type: 'timestamp' })
  assignedAt: Date;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expiresAt: Date;
}
