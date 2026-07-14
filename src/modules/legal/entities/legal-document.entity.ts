import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

export enum LegalDocumentType {
  TERMS = 'terms',
  PRIVACY = 'privacy',
  COOKIES = 'cookies',
  POLICY = 'policy',
}

@Entity('mkf_legal_document')
export class LegalDocument extends BaseEntity {
  @Column({ type: 'enum', enum: LegalDocumentType })
  type: LegalDocumentType;

  @Column()
  title: string;

  @Column()
  version: string;

  @Column({ type: 'longtext' })
  content: string;

  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt: Date;

  @Column({ name: 'is_active', default: false })
  isActive: boolean;
}
