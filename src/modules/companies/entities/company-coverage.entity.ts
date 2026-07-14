import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from './company.entity';

@Entity('mkf_company_coverage')
export class CompanyCoverage extends BaseEntity {
  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column()
  country: string;

  @Column({ nullable: true })
  state: string;

  @Column()
  city: string;

  @Column({ name: 'delivery_available', default: false })
  deliveryAvailable: boolean;
}
