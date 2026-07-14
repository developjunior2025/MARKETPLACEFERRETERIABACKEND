import { IsEnum, IsOptional, IsString } from 'class-validator';
import { LeadStatus, LeadPriority } from '../entities/lead.entity';

export class UpdateLeadDto {
  @IsOptional()
  @IsEnum(LeadStatus)
  status?: LeadStatus;

  @IsOptional()
  @IsEnum(LeadPriority)
  priority?: LeadPriority;

  @IsOptional()
  @IsString()
  lossReason?: string;
}
