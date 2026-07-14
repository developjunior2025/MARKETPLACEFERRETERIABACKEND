import {
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';
import { PromotionType } from '../entities/promotion.entity';

export class CreatePromotionDto {
  @IsInt()
  companyId: number;

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(PromotionType)
  promotionType: PromotionType;

  @IsDateString()
  startsAt: string;

  @IsDateString()
  endsAt: string;
}
