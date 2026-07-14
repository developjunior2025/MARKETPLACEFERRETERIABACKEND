import { IsInt, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateSearchQueryLogDto {
  @IsOptional()
  @IsInt()
  userId?: number;

  @IsString()
  queryText: string;

  @IsOptional()
  @IsObject()
  filtersJson?: Record<string, unknown>;

  @IsOptional()
  @IsInt()
  resultsCount?: number;

  @IsOptional()
  @IsString()
  sessionId?: string;
}
