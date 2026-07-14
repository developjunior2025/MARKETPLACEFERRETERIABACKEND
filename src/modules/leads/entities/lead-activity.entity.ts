import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Lead } from './lead.entity';
import { User } from '../../users/entities/user.entity';

export enum LeadActivityType {
  NOTE = 'note',
  CALL = 'call',
  EMAIL = 'email',
  STATUS_CHANGE = 'status_change',
}

@Entity('mkf_lead_activity')
export class LeadActivity extends BaseEntity {
  @ManyToOne(() => Lead, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'lead_id' })
  lead: Lead;

  @Column({ name: 'activity_type', type: 'enum', enum: LeadActivityType })
  activityType: LeadActivityType;

  @Column({ type: 'text' })
  description: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'performed_by_user_id' })
  performedBy: User;
}
