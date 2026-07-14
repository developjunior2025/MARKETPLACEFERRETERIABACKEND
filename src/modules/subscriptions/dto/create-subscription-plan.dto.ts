import { IsArray, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateSubscriptionPlanDto {
  @IsString()
  name: string;

  @IsString()
  code: string;

  @IsOptional()
  @IsString()
  priceMonthly?: string;

  @IsOptional()
  @IsString()
  priceYearly?: string;

  @IsOptional()
  @IsArray()
  featuresJson?: string[];

  @IsOptional()
  @IsObject()
  limitsJson?: Record<string, number>;
}
