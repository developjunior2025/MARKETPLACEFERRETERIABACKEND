import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { CompanyProduct } from './company-product.entity';
import { User } from '../../users/entities/user.entity';

@Entity('mkf_company_product_view')
export class CompanyProductView extends BaseEntity {
  @ManyToOne(() => CompanyProduct, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_product_id' })
  companyProduct: CompanyProduct;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'viewed_at', type: 'timestamp' })
  viewedAt: Date;

  @Column({ name: 'user_agent', nullable: true })
  userAgent: string;

  @Column({ name: 'ip_hash', nullable: true })
  ipHash: string;
}
