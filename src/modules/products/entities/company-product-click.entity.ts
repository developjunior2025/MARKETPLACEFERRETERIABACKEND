import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { CompanyProduct } from './company-product.entity';
import { User } from '../../users/entities/user.entity';

export enum ProductClickType {
  CONTACT = 'contact',
  WEBSITE = 'website',
  PHONE = 'phone',
  WHATSAPP = 'whatsapp',
}

@Entity('mkf_company_product_click')
export class CompanyProductClick extends BaseEntity {
  @ManyToOne(() => CompanyProduct, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_product_id' })
  companyProduct: CompanyProduct;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'click_type', type: 'enum', enum: ProductClickType })
  clickType: ProductClickType;

  @Column({ name: 'clicked_at', type: 'timestamp' })
  clickedAt: Date;
}
