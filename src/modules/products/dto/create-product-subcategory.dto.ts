import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateProductSubcategoryDto {
  @IsInt()
  categoryId: number;

  @IsString()
  name: string;

  @IsString()
  slug: string;

  @IsOptional()
  @IsString()
  description?: string;
}
