import { Type } from 'class-transformer';
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

class CreateOrderItemDto {
  @IsInt()
  companyProductId: number;

  @IsInt()
  @Min(1)
  quantity: number;

  @IsString()
  unitPrice: string;
}

export class CreateOrderDto {
  @IsInt()
  buyerUserId: number;

  @IsInt()
  companyId: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
}
