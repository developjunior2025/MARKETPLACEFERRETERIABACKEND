import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

export enum ContentPostStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
}

@Entity('mkf_content_post')
export class ContentPost extends BaseEntity {
  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  body: string;

  @Column({ name: 'cover_image_url', nullable: true })
  coverImageUrl: string;

  @Column({
    type: 'enum',
    enum: ContentPostStatus,
    default: ContentPostStatus.DRAFT,
  })
  status: ContentPostStatus;

  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt: Date;
}
