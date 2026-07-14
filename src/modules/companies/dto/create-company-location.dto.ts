import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateCompanyLocationDto {
  @IsString()
  country: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsString()
  city: string;

  @IsString()
  address: string;

  @IsOptional()
  @IsString()
  postalCode?: string;

  @IsOptional()
  @IsString()
  latitude?: string;

  @IsOptional()
  @IsString()
  longitude?: string;

  @IsOptional()
  @IsBoolean()
  isMain?: boolean;
}
