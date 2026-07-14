import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum CompanyType {
  HARDWARE_STORE = 'hardware_store',
  SUPPLIER = 'supplier',
  DISTRIBUTOR = 'distributor',
  MANUFACTURER = 'manufacturer',
  WHOLESALER = 'wholesaler',
}

export enum CompanyStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  SUSPENDED = 'suspended',
}

@Entity('mkf_company')
export class Company extends BaseEntity {
  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'owner_user_id' })
  owner: User;

  @Column()
  name: string;

  @Column({ name: 'legal_name', nullable: true })
  legalName: string;

  @Column({ name: 'tax_id', nullable: true })
  taxId: string;

  @Column({ name: 'company_type', type: 'enum', enum: CompanyType })
  companyType: CompanyType;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  whatsapp: string;

  @Column({ nullable: true })
  website: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'logo_url', nullable: true })
  logoUrl: string;

  @Column({ type: 'enum', enum: CompanyStatus, default: CompanyStatus.DRAFT })
  status: CompanyStatus;
}
