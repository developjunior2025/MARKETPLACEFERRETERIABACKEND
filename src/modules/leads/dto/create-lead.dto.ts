import { IsEmail, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { LeadSourceType, LeadPriority } from '../entities/lead.entity';

export class CreateLeadDto {
  @IsEnum(LeadSourceType)
  sourceType: LeadSourceType;

  @IsOptional()
  @IsInt()
  sourceId?: number;

  @IsOptional()
  @IsInt()
  companyId?: number;

  @IsString()
  contactName: string;

  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @IsOptional()
  @IsString()
  contactPhone?: string;

  @IsOptional()
  @IsEnum(LeadPriority)
  priority?: LeadPriority;
}
