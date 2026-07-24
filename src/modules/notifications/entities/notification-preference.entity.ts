import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { User } from '../../users/entities/user.entity';

export enum NotificationPreferenceChannel {
  PUSH = 'push',
  EMAIL = 'email',
}

@Entity('mkf_notification_preference')
export class NotificationPreference extends BaseEntity {
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  type: string;

  @Column({
    type: 'enum',
    enum: NotificationPreferenceChannel,
  })
  channel: NotificationPreferenceChannel;

  @Column({ default: true })
  enabled: boolean;
}
