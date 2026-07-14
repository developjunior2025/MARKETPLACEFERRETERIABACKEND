import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateQuoteRequestLineDto {
  @IsOptional()
  @IsInt()
  productId?: number;

  @IsOptional()
  @IsString()
  productNameFreeText?: string;

  @IsString()
  quantity: string;

  @IsOptional()
  @IsString()
  unitOfMeasure?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
