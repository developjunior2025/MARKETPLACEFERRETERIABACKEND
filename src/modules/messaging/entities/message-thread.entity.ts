import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { QuoteRequest } from '../../quotes/entities/quote-request.entity';
import { ContactRequest } from '../../contacts/entities/contact-request.entity';

export enum MessageThreadStatus {
  OPEN = 'open',
  CLOSED = 'closed',
  ARCHIVED = 'archived',
}

@Entity('mkf_message_thread')
export class MessageThread extends BaseEntity {
  @Column({ nullable: true })
  subject: string;

  @ManyToOne(() => QuoteRequest, { nullable: true })
  @JoinColumn({ name: 'related_quote_request_id' })
  relatedQuoteRequest: QuoteRequest;

  @ManyToOne(() => ContactRequest, { nullable: true })
  @JoinColumn({ name: 'related_contact_request_id' })
  relatedContactRequest: ContactRequest;

  @Column({
    type: 'enum',
    enum: MessageThreadStatus,
    default: MessageThreadStatus.OPEN,
  })
  status: MessageThreadStatus;
}
