import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from './user.entity';

@Entity('mkf_user_privacy_setting')
export class UserPrivacySetting extends BaseEntity {
  @OneToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'public_profile', default: true })
  publicProfile: boolean;

  @Column({ name: 'precise_location', default: false })
  preciseLocation: boolean;

  @Column({ name: 'browsing_history', default: true })
  browsingHistory: boolean;

  @Column({ default: false })
  marketing: boolean;
}
