import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ReviewStatus } from '../entities/review.entity';

export class UpdateReviewDto {
  @IsOptional()
  @IsEnum(ReviewStatus)
  status?: ReviewStatus;

  @IsOptional()
  @IsString()
  replyText?: string;
}
