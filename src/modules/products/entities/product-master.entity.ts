import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { ProductCategory } from './product-category.entity';
import { ProductSubcategory } from './product-subcategory.entity';
import { Brand } from '../../brands/entities/brand.entity';

export enum ProductStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  SUSPENDED = 'suspended',
}

@Entity('mkf_product_master')
export class ProductMaster extends BaseEntity {
  @Column({ unique: true })
  sku: string;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @ManyToOne(() => Brand, { nullable: true })
  @JoinColumn({ name: 'brand_id' })
  brand: Brand;

  @ManyToOne(() => ProductCategory, { nullable: false })
  @JoinColumn({ name: 'category_id' })
  category: ProductCategory;

  @ManyToOne(() => ProductSubcategory, { nullable: true })
  @JoinColumn({ name: 'subcategory_id' })
  subcategory: ProductSubcategory;

  @Column({ name: 'unit_of_measure', default: 'unidad' })
  unitOfMeasure: string;

  @Column({ name: 'main_image_url', nullable: true })
  mainImageUrl: string;

  @Column({ name: 'gallery_json', type: 'json', nullable: true })
  galleryJson: string[];

  @Column({ name: 'specs_json', type: 'json', nullable: true })
  specsJson: Record<string, unknown>;

  @Column({ type: 'enum', enum: ProductStatus, default: ProductStatus.DRAFT })
  status: ProductStatus;
}
