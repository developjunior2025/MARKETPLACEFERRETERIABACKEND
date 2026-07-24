import { IsArray, IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdatePlatformSettingDto {
  @IsOptional()
  @IsString()
  siteName?: string;

  @IsOptional()
  @IsString()
  tagline?: string;

  @IsOptional()
  @IsString()
  seoDescription?: string;

  @IsOptional()
  @IsString()
  defaultCurrency?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  supportedLanguagesJson?: string[];

  @IsOptional()
  @IsString()
  timezone?: string;

  @IsOptional()
  @IsString()
  dateFormat?: string;

  @IsOptional()
  @IsBoolean()
  requireTwoFactorForAdmins?: boolean;

  @IsOptional()
  @IsInt()
  passwordExpiryDays?: number;
}
