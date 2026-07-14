import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { MessageThread } from './message-thread.entity';
import { User } from '../../users/entities/user.entity';

@Entity('mkf_message')
export class Message extends BaseEntity {
  @ManyToOne(() => MessageThread, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'thread_id' })
  thread: MessageThread;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'sender_user_id' })
  sender: User;

  @Column({ type: 'text' })
  body: string;

  @Column({ name: 'read_at', type: 'timestamp', nullable: true })
  readAt: Date;
}
