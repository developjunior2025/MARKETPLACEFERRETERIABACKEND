import { IsEnum } from 'class-validator';
import { ReviewStatus } from '../entities/review.entity';

export class UpdateReviewDto {
  @IsEnum(ReviewStatus)
  status: ReviewStatus;
}
