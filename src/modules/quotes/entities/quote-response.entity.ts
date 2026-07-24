import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { QuoteRequest } from './quote-request.entity';
import { Company } from '../../companies/entities/company.entity';

export enum QuoteResponseStatus {
  PENDING = 'pending',
  SENT = 'sent',
  ACCEPTED = 'accepted',
  DECLINED = 'declined',
}

@Entity('mkf_quote_response')
export class QuoteResponse extends BaseEntity {
  @ManyToOne(() => QuoteRequest, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'quote_request_id' })
  quoteRequest: QuoteRequest;

  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ type: 'text', nullable: true })
  message: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  amount: string;

  @Column({
    type: 'enum',
    enum: QuoteResponseStatus,
    default: QuoteResponseStatus.PENDING,
  })
  status: QuoteResponseStatus;

  @Column({ name: 'responded_at', type: 'timestamp', nullable: true })
  respondedAt: Date;
}
