import { IsEnum, IsOptional } from 'class-validator';
import { PromotionStatus } from '../entities/promotion.entity';

export class UpdatePromotionDto {
  @IsOptional()
  @IsEnum(PromotionStatus)
  status?: PromotionStatus;
}
