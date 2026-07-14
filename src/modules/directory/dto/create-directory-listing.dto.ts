import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateDirectoryListingDto {
  @IsInt()
  companyId: number;

  @IsOptional()
  @IsString()
  headline?: string;

  @IsOptional()
  @IsString()
  highlightDescription?: string;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @IsOptional()
  @IsBoolean()
  isSponsored?: boolean;
}
