import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { ContractorServiceStatus } from '../entities/contractor-service.entity';

export class CreateContractorServiceDto {
  @IsString()
  category: string;

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  priceFrom?: string;

  @IsOptional()
  @IsString()
  priceLabel?: string;

  @IsOptional()
  @IsString()
  unitLabel?: string;

  @IsOptional()
  @IsEnum(ContractorServiceStatus)
  status?: ContractorServiceStatus;

  @IsOptional()
  @IsString()
  warningNote?: string;

  @IsOptional()
  @IsBoolean()
  isVisible?: boolean;
}
