import { IsArray, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { StoreFormat } from '../entities/hardware-store-profile.entity';

export class UpdateHardwareStoreProfileDto {
  @IsOptional()
  @IsEnum(StoreFormat)
  storeFormat?: StoreFormat;

  @IsOptional()
  @IsInt()
  yearsOfOperation?: number;

  @IsOptional()
  @IsString()
  employeesRange?: string;

  @IsOptional()
  @IsArray()
  deliveryOptions?: string[];
}
