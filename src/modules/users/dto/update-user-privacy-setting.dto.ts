import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateUserPrivacySettingDto {
  @IsOptional()
  @IsBoolean()
  publicProfile?: boolean;

  @IsOptional()
  @IsBoolean()
  preciseLocation?: boolean;

  @IsOptional()
  @IsBoolean()
  browsingHistory?: boolean;

  @IsOptional()
  @IsBoolean()
  marketing?: boolean;
}
