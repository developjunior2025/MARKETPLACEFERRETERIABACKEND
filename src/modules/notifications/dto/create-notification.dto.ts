import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { NotificationChannel } from '../entities/notification.entity';

export class CreateNotificationDto {
  @IsInt()
  userId: number;

  @IsString()
  type: string;

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  body?: string;

  @IsOptional()
  @IsEnum(NotificationChannel)
  channel?: NotificationChannel;
}
