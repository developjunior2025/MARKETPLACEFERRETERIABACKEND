import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from './company.entity';

export enum StoreFormat {
  PHYSICAL = 'physical',
  ONLINE = 'online',
  HYBRID = 'hybrid',
}

@Entity('mkf_hardware_store_profile')
export class HardwareStoreProfile extends BaseEntity {
  @OneToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({
    name: 'store_format',
    type: 'enum',
    enum: StoreFormat,
    default: StoreFormat.PHYSICAL,
  })
  storeFormat: StoreFormat;

  @Column({ name: 'years_of_operation', nullable: true })
  yearsOfOperation: number;

  @Column({ name: 'employees_range', nullable: true })
  employeesRange: string;

  @Column({ name: 'delivery_options', type: 'json', nullable: true })
  deliveryOptions: string[];

  @Column({ name: 'brand_primary_color', nullable: true })
  brandPrimaryColor: string;

  @Column({ name: 'brand_secondary_color', nullable: true })
  brandSecondaryColor: string;

  @Column({ name: 'brand_manual_url', nullable: true })
  brandManualUrl: string;
}
