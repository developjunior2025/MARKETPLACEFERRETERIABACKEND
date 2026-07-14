import { IsEnum } from 'class-validator';
import { MessageThreadStatus } from '../entities/message-thread.entity';

export class UpdateMessageThreadDto {
  @IsEnum(MessageThreadStatus)
  status: MessageThreadStatus;
}
