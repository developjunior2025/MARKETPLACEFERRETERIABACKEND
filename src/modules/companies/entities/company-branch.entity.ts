import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { Company } from './company.entity';
import { CompanyLocation } from './company-location.entity';

export enum CompanyBranchStatus {
  OPEN = 'open',
  CLOSED = 'closed',
  MAINTENANCE = 'maintenance',
}

@Entity('mkf_company_branch')
export class CompanyBranch extends BaseEntity {
  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @ManyToOne(() => CompanyLocation, { nullable: true })
  @JoinColumn({ name: 'location_id' })
  location: CompanyLocation;

  @Column()
  name: string;

  @Column({ nullable: true })
  phone: string;

  @Column({
    type: 'enum',
    enum: CompanyBranchStatus,
    default: CompanyBranchStatus.OPEN,
  })
  status: CompanyBranchStatus;

  @Column({ name: 'schedule_json', type: 'json', nullable: true })
  scheduleJson: Record<string, unknown>;
}
