import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateCompanyBranchDto {
  @IsOptional()
  @IsInt()
  locationId?: number;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  scheduleJson?: Record<string, unknown>;
}
