import { IsEnum, IsOptional } from 'class-validator';
import { CompanySubscriptionStatus } from '../entities/company-subscription.entity';

export class UpdateCompanySubscriptionDto {
  @IsOptional()
  @IsEnum(CompanySubscriptionStatus)
  status?: CompanySubscriptionStatus;
}
