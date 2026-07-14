import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from './company.entity';

@Entity('mkf_company_certification')
export class CompanyCertification extends BaseEntity {
  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column()
  name: string;

  @Column({ nullable: true })
  issuer: string;

  @Column({ name: 'document_url', nullable: true })
  documentUrl: string;

  @Column({ name: 'issued_at', type: 'date', nullable: true })
  issuedAt: Date;

  @Column({ name: 'expires_at', type: 'date', nullable: true })
  expiresAt: Date;
}
