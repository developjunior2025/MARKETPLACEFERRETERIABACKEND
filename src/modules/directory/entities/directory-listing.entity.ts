import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from '../../companies/entities/company.entity';

export enum DirectoryListingStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  SUSPENDED = 'suspended',
}

@Entity('mkf_directory_listing')
export class DirectoryListing extends BaseEntity {
  @OneToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ nullable: true })
  headline: string;

  @Column({ name: 'highlight_description', type: 'text', nullable: true })
  highlightDescription: string;

  @Column({ name: 'is_featured', default: false })
  isFeatured: boolean;

  @Column({ name: 'is_sponsored', default: false })
  isSponsored: boolean;

  @Column({ name: 'views_count', default: 0 })
  viewsCount: number;

  @Column({
    type: 'enum',
    enum: DirectoryListingStatus,
    default: DirectoryListingStatus.DRAFT,
  })
  status: DirectoryListingStatus;
}
