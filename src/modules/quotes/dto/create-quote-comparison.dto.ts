import { IsArray, IsInt, IsOptional } from 'class-validator';

export class CreateQuoteComparisonDto {
  @IsOptional()
  @IsInt()
  createdByUserId?: number;

  @IsArray()
  comparedResponseIds: number[];
}
