import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateCompanyCoverageDto {
  @IsString()
  country: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsString()
  city: string;

  @IsOptional()
  @IsBoolean()
  deliveryAvailable?: boolean;
}
