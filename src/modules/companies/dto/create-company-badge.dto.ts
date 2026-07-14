import { IsDateString, IsEnum, IsOptional } from 'class-validator';
import { BadgeType } from '../entities/company-badge.entity';

export class CreateCompanyBadgeDto {
  @IsEnum(BadgeType)
  badgeType: BadgeType;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
