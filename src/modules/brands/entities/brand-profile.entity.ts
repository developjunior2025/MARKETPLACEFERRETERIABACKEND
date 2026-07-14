import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Brand } from './brand.entity';

@Entity('mkf_brand_profile')
export class BrandProfile extends BaseEntity {
  @OneToOne(() => Brand, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'brand_id' })
  brand: Brand;

  @Column({ type: 'text', nullable: true })
  story: string;

  @Column({ name: 'banner_url', nullable: true })
  bannerUrl: string;

  @Column({ name: 'social_links_json', type: 'json', nullable: true })
  socialLinksJson: Record<string, string>;
}
