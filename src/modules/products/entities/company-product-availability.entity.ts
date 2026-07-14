import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { CompanyProduct } from './company-product.entity';
import { User } from '../../users/entities/user.entity';

export enum AvailabilityStatus {
  IN_STOCK = 'in_stock',
  LOW_STOCK = 'low_stock',
  OUT_OF_STOCK = 'out_of_stock',
  ON_ORDER = 'on_order',
}

@Entity('mkf_company_product_availability')
export class CompanyProductAvailability extends BaseEntity {
  @ManyToOne(() => CompanyProduct, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_product_id' })
  companyProduct: CompanyProduct;

  @Column({
    name: 'availability_status',
    type: 'enum',
    enum: AvailabilityStatus,
    default: AvailabilityStatus.IN_STOCK,
  })
  availabilityStatus: AvailabilityStatus;

  @Column({ type: 'text', nullable: true })
  note: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'updated_by_user_id' })
  updatedBy: User;
}
