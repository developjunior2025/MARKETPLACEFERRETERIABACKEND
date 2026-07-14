import { IsEnum, IsOptional, IsString } from 'class-validator';
import { CompanyProductStatus } from '../entities/company-product.entity';

export class UpdateCompanyProductDto {
  @IsOptional()
  @IsString()
  externalUrl?: string;

  @IsOptional()
  @IsEnum(CompanyProductStatus)
  status?: CompanyProductStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}
