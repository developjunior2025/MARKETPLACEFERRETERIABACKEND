import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { VerificationStatus } from '../entities/company-verification.entity';

export class UpdateVerificationDto {
  @IsEnum(VerificationStatus)
  status: VerificationStatus;

  @IsOptional()
  @IsInt()
  verifiedByUserId?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
