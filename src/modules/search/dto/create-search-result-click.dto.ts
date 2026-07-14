import { IsEnum, IsInt, IsOptional } from 'class-validator';
import { SearchResultType } from '../entities/search-result-click.entity';

export class CreateSearchResultClickDto {
  @IsEnum(SearchResultType)
  resultType: SearchResultType;

  @IsInt()
  resultId: number;

  @IsOptional()
  @IsInt()
  position?: number;
}
