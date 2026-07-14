import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { SupportTicketPriority } from '../entities/support-ticket.entity';

export class CreateSupportTicketDto {
  @IsInt()
  userId: number;

  @IsString()
  subject: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsEnum(SupportTicketPriority)
  priority?: SupportTicketPriority;
}
