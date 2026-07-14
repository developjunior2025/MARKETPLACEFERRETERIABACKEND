import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateCompanyProductViewDto {
  @IsOptional()
  @IsInt()
  userId?: number;

  @IsOptional()
  @IsString()
  userAgent?: string;

  @IsOptional()
  @IsString()
  ipHash?: string;
}
