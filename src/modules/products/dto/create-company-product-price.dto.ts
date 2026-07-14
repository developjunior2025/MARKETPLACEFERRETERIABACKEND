import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateCompanyProductPriceDto {
  @IsString()
  price: string;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsDateString()
  validFrom?: string;

  @IsOptional()
  @IsDateString()
  validTo?: string;
}
