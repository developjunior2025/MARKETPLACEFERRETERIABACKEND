import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

export enum SubscriptionPlanStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

@Entity('mkf_subscription_plan')
export class SubscriptionPlan extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @Column({
    name: 'price_monthly',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  priceMonthly: string;

  @Column({
    name: 'price_yearly',
    type: 'decimal',
    precision: 12,
    scale: 2,
    default: 0,
  })
  priceYearly: string;

  @Column({ name: 'features_json', type: 'json', nullable: true })
  featuresJson: string[];

  @Column({ name: 'limits_json', type: 'json', nullable: true })
  limitsJson: Record<string, number>;

  @Column({
    type: 'enum',
    enum: SubscriptionPlanStatus,
    default: SubscriptionPlanStatus.ACTIVE,
  })
  status: SubscriptionPlanStatus;
}
