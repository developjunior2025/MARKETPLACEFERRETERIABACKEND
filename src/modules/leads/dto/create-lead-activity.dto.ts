import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { LeadActivityType } from '../entities/lead-activity.entity';

export class CreateLeadActivityDto {
  @IsEnum(LeadActivityType)
  activityType: LeadActivityType;

  @IsString()
  description: string;

  @IsOptional()
  @IsInt()
  performedByUserId?: number;
}
