import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { SearchQueryLog } from './search-query-log.entity';

export enum SearchResultType {
  PRODUCT = 'product',
  COMPANY = 'company',
  BRAND = 'brand',
  CONTRACTOR = 'contractor',
}

@Entity('mkf_search_result_click')
export class SearchResultClick extends BaseEntity {
  @ManyToOne(() => SearchQueryLog, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'search_query_log_id' })
  searchQueryLog: SearchQueryLog;

  @Column({ name: 'result_type', type: 'enum', enum: SearchResultType })
  resultType: SearchResultType;

  @Column({ name: 'result_id' })
  resultId: number;

  @Column({ nullable: true })
  position: number;
}
