import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ContentPostStatus } from '../entities/content-post.entity';

export class CreateContentPostDto {
  @IsString()
  title: string;

  @IsString()
  slug: string;

  @IsOptional()
  @IsString()
  body?: string;

  @IsOptional()
  @IsString()
  coverImageUrl?: string;

  @IsOptional()
  @IsEnum(ContentPostStatus)
  status?: ContentPostStatus;
}
