import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from '../../companies/entities/company.entity';

export enum AdCampaignStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
}

@Entity('mkf_ad_campaign')
export class AdCampaign extends BaseEntity {
  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column()
  name: string;

  @Column({ nullable: true })
  objective: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  budget: string;

  @Column({ name: 'starts_at', type: 'timestamp' })
  startsAt: Date;

  @Column({ name: 'ends_at', type: 'timestamp' })
  endsAt: Date;

  @Column({
    type: 'enum',
    enum: AdCampaignStatus,
    default: AdCampaignStatus.DRAFT,
  })
  status: AdCampaignStatus;
}
