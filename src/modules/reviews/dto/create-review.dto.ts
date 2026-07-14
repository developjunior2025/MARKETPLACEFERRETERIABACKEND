import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { ReviewTargetType } from '../entities/review-target-type.enum';

export class CreateReviewDto {
  @IsInt()
  authorUserId: number;

  @IsEnum(ReviewTargetType)
  targetType: ReviewTargetType;

  @IsInt()
  targetId: number;

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  comment?: string;
}
