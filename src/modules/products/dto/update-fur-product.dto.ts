import { IsArray, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateFurProductDto {
  @IsOptional()
  @IsString()
  furCode?: string;

  @IsOptional()
  @IsString()
  originCountry?: string;

  @IsOptional()
  @IsInt()
  warrantyMonths?: number;

  @IsOptional()
  @IsArray()
  certifications?: string[];
}
