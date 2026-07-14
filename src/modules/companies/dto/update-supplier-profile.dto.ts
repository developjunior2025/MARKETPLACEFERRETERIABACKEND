import { IsBoolean, IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateSupplierProfileDto {
  @IsOptional()
  @IsString()
  supplierCategory?: string;

  @IsOptional()
  @IsString()
  minOrderValue?: string;

  @IsOptional()
  @IsInt()
  leadTimeDays?: number;

  @IsOptional()
  @IsBoolean()
  exportCapability?: boolean;
}
