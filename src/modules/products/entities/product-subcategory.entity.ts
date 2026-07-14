import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { ProductCategory } from './product-category.entity';

@Entity('mkf_product_subcategory')
export class ProductSubcategory extends BaseEntity {
  @ManyToOne(() => ProductCategory, { nullable: false })
  @JoinColumn({ name: 'category_id' })
  category: ProductCategory;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;
}
