import { IsInt, Min } from 'class-validator';

export class UpsertStockLevelDto {
  @IsInt()
  warehouseId: number;

  @IsInt()
  companyProductId: number;

  @IsInt()
  @Min(0)
  quantity: number;

  @IsInt()
  @Min(0)
  minThreshold: number;
}
