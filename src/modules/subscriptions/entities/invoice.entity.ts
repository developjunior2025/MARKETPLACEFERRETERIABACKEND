import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { CompanySubscription } from './company-subscription.entity';

export enum InvoiceStatus {
  PENDING = 'pending',
  PAID = 'paid',
  OVERDUE = 'overdue',
}

@Entity('mkf_invoice')
export class Invoice extends BaseEntity {
  @ManyToOne(() => CompanySubscription, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_subscription_id' })
  companySubscription: CompanySubscription;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount: string;

  @Column({ name: 'issued_at', type: 'timestamp' })
  issuedAt: Date;

  @Column({ name: 'due_at', type: 'timestamp', nullable: true })
  dueAt: Date;

  @Column({
    type: 'enum',
    enum: InvoiceStatus,
    default: InvoiceStatus.PENDING,
  })
  status: InvoiceStatus;

  @Column({ name: 'pdf_url', nullable: true })
  pdfUrl: string;
}
