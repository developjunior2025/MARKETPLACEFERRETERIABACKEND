import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from '../../companies/entities/company.entity';

export enum LeadSourceType {
  PRODUCT = 'product',
  COMPANY = 'company',
  SEARCH = 'search',
  CTA = 'cta',
  QUOTE_REQUEST = 'quote_request',
  CONTACT_REQUEST = 'contact_request',
}

export enum LeadStatus {
  NEW = 'new',
  IN_REVIEW = 'in_review',
  CONTACTED = 'contacted',
  RESPONDED = 'responded',
  CLOSED = 'closed',
  LOST = 'lost',
}

export enum LeadPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

@Entity('mkf_lead')
export class Lead extends BaseEntity {
  @Column({ name: 'source_type', type: 'enum', enum: LeadSourceType })
  sourceType: LeadSourceType;

  @Column({ name: 'source_id', nullable: true })
  sourceId: number;

  @ManyToOne(() => Company, { nullable: true })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ name: 'contact_name' })
  contactName: string;

  @Column({ name: 'contact_email', nullable: true })
  contactEmail: string;

  @Column({ name: 'contact_phone', nullable: true })
  contactPhone: string;

  @Column({ type: 'enum', enum: LeadStatus, default: LeadStatus.NEW })
  status: LeadStatus;

  @Column({
    type: 'enum',
    enum: LeadPriority,
    default: LeadPriority.MEDIUM,
  })
  priority: LeadPriority;

  @Column({ name: 'loss_reason', nullable: true })
  lossReason: string;
}
