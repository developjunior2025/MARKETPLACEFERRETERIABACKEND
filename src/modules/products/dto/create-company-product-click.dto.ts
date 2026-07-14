import { IsEnum, IsInt, IsOptional } from 'class-validator';
import { ProductClickType } from '../entities/company-product-click.entity';

export class CreateCompanyProductClickDto {
  @IsEnum(ProductClickType)
  clickType: ProductClickType;

  @IsOptional()
  @IsInt()
  userId?: number;
}
