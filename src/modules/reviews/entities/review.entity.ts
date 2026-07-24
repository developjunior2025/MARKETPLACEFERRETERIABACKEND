import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';
import { ReviewTargetType } from './review-target-type.enum';

export enum ReviewStatus {
  PENDING = 'pending',
  PUBLISHED = 'published',
  REJECTED = 'rejected',
  FLAGGED = 'flagged',
}

@Entity('mkf_review')
export class Review extends BaseEntity {
  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'author_user_id' })
  author: User;

  @Column({ name: 'target_type', type: 'enum', enum: ReviewTargetType })
  targetType: ReviewTargetType;

  @Column({ name: 'target_id' })
  targetId: number;

  @Column({ type: 'int' })
  rating: number;

  @Column({ nullable: true })
  title: string;

  @Column({ type: 'text', nullable: true })
  comment: string;

  @Column({ type: 'enum', enum: ReviewStatus, default: ReviewStatus.PENDING })
  status: ReviewStatus;

  @Column({ name: 'reply_text', type: 'text', nullable: true })
  replyText: string;

  @Column({ name: 'replied_at', type: 'timestamp', nullable: true })
  repliedAt: Date;
}
