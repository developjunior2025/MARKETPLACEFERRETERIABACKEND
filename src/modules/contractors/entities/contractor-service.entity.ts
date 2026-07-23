import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum ContractorServiceStatus {
  PUBLISHED = 'published',
  DRAFT = 'draft',
  INACTIVE = 'inactive',
}

@Entity('mkf_contractor_service')
export class ContractorService extends BaseEntity {
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'contractor_user_id' })
  contractor: User;

  @Column()
  category: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'price_from', type: 'decimal', precision: 12, scale: 2, nullable: true })
  priceFrom: string;

  @Column({ name: 'price_label', nullable: true })
  priceLabel: string;

  @Column({ name: 'unit_label', nullable: true })
  unitLabel: string;

  @Column({
    type: 'enum',
    enum: ContractorServiceStatus,
    default: ContractorServiceStatus.DRAFT,
  })
  status: ContractorServiceStatus;

  @Column({ name: 'warning_note', nullable: true })
  warningNote: string;

  @Column({ name: 'is_visible', default: true })
  isVisible: boolean;
}
