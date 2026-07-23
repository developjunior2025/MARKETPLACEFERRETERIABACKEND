import { IsBoolean, IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateContractorPortfolioItemDto {
  @IsString()
  title: string;

  @IsString()
  category: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDateString()
  completedAt?: string;

  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsString()
  testimonialQuote?: string;

  @IsOptional()
  @IsString()
  testimonialAuthor?: string;
}
