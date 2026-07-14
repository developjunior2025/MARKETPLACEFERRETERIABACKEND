import { IsEnum, IsOptional } from 'class-validator';
import {
  SupportTicketStatus,
  SupportTicketPriority,
} from '../entities/support-ticket.entity';

export class UpdateSupportTicketDto {
  @IsOptional()
  @IsEnum(SupportTicketStatus)
  status?: SupportTicketStatus;

  @IsOptional()
  @IsEnum(SupportTicketPriority)
  priority?: SupportTicketPriority;
}
