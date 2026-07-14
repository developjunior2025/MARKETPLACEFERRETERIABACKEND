import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

@Entity('mkf_search_query_log')
export class SearchQueryLog extends BaseEntity {
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'query_text' })
  queryText: string;

  @Column({ name: 'filters_json', type: 'json', nullable: true })
  filtersJson: Record<string, unknown>;

  @Column({ name: 'results_count', default: 0 })
  resultsCount: number;

  @Column({ name: 'session_id', nullable: true })
  sessionId: string;
}
