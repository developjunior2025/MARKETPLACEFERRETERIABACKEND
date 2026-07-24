import { IsBoolean, IsEnum, IsInt, IsString } from 'class-validator';
import { NotificationPreferenceChannel } from '../entities/notification-preference.entity';

export class UpsertNotificationPreferenceDto {
  @IsInt()
  userId: number;

  @IsString()
  type: string;

  @IsEnum(NotificationPreferenceChannel)
  channel: NotificationPreferenceChannel;

  @IsBoolean()
  enabled: boolean;
}
