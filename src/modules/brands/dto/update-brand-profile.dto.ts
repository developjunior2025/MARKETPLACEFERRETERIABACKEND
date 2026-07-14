import { IsObject, IsOptional, IsString } from 'class-validator';

export class UpdateBrandProfileDto {
  @IsOptional()
  @IsString()
  story?: string;

  @IsOptional()
  @IsString()
  bannerUrl?: string;

  @IsOptional()
  @IsObject()
  socialLinksJson?: Record<string, string>;
}
