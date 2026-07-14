import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateCompanyProductDto {
  @IsInt()
  companyId: number;

  @IsInt()
  productId: number;

  @IsOptional()
  @IsString()
  externalUrl?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
