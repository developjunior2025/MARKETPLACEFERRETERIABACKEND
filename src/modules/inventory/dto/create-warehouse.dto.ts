import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { WarehouseStatus } from '../entities/warehouse.entity';

export class CreateWarehouseDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsEnum(WarehouseStatus)
  status?: WarehouseStatus;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  capacityPercent?: number;
}
