import { IsInt, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateExportJobDto {
  @IsOptional()
  @IsInt()
  requestedByUserId?: number;

  @IsString()
  reportType: string;

  @IsOptional()
  @IsObject()
  filtersJson?: Record<string, unknown>;
}
