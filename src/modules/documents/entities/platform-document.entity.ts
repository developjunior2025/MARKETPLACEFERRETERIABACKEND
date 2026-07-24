import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum DocumentOwnerType {
  COMPANY = 'company',
  CONTRACTOR = 'contractor',
  USER = 'user',
}

export enum DocumentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  EXPIRING = 'expiring',
  REJECTED = 'rejected',
}

@Entity('mkf_platform_document')
export class PlatformDocument extends BaseEntity {
  @Column({ name: 'owner_type', type: 'enum', enum: DocumentOwnerType })
  ownerType: DocumentOwnerType;

  @Column({ name: 'owner_id', type: 'bigint' })
  ownerId: number;

  @Column({ name: 'doc_type' })
  docType: string;

  @Column({ name: 'file_url' })
  fileUrl: string;

  @Column({ name: 'file_name', nullable: true })
  fileName: string;

  @Column({ name: 'file_size_bytes', type: 'int', nullable: true })
  fileSizeBytes: number;

  @Column({ name: 'mime_type', nullable: true })
  mimeType: string;

  @Column({
    type: 'enum',
    enum: DocumentStatus,
    default: DocumentStatus.PENDING,
  })
  status: DocumentStatus;

  @Column({ name: 'issued_at', type: 'date', nullable: true })
  issuedAt: Date;

  @Column({ name: 'expires_at', type: 'date', nullable: true })
  expiresAt: Date;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'reviewed_by_user_id' })
  reviewedBy: User;

  @Column({ name: 'reviewed_at', type: 'timestamp', nullable: true })
  reviewedAt: Date;
}
