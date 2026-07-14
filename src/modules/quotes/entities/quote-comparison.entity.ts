import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { QuoteRequest } from './quote-request.entity';
import { User } from '../../users/entities/user.entity';

@Entity('mkf_quote_comparison')
export class QuoteComparison extends BaseEntity {
  @ManyToOne(() => QuoteRequest, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'quote_request_id' })
  quoteRequest: QuoteRequest;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'created_by_user_id' })
  createdBy: User;

  @Column({ name: 'compared_response_ids', type: 'json' })
  comparedResponseIds: number[];
}
