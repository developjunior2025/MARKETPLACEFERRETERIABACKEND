import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { ReviewTargetType } from './review-target-type.enum';

@Entity('mkf_reputation_score')
export class ReputationScore extends BaseEntity {
  @Column({ name: 'target_type', type: 'enum', enum: ReviewTargetType })
  targetType: ReviewTargetType;

  @Column({ name: 'target_id' })
  targetId: number;

  @Column({
    name: 'average_rating',
    type: 'decimal',
    precision: 3,
    scale: 2,
    default: 0,
  })
  averageRating: string;

  @Column({ name: 'total_reviews', default: 0 })
  totalReviews: number;

  @Column({ name: 'last_calculated_at', type: 'timestamp', nullable: true })
  lastCalculatedAt: Date;
}
