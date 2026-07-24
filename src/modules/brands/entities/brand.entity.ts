import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

export enum BrandStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
}

@Entity('mkf_brand')
export class Brand extends BaseEntity {
  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'logo_url', nullable: true })
  logoUrl: string;

  @Column({ nullable: true })
  website: string;

  @Column({ name: 'country_of_origin', nullable: true })
  countryOfOrigin: string;

  @Column({ type: 'enum', enum: BrandStatus, default: BrandStatus.DRAFT })
  status: BrandStatus;

  @Column({ default: false })
  verified: boolean;
}
