import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum CompareType {
  PRODUCT = 'product',
  COMPANY = 'company',
  CONTRACTOR = 'contractor',
}

@Entity('mkf_compare_session')
export class CompareSession extends BaseEntity {
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'session_token' })
  sessionToken: string;

  @Column({ name: 'compare_type', type: 'enum', enum: CompareType })
  compareType: CompareType;

  @Column({ name: 'item_ids_json', type: 'json' })
  itemIdsJson: number[];
}
