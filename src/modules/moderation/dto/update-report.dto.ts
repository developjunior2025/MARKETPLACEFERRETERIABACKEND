import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { ReportStatus } from '../entities/report.entity';

export class UpdateReportDto {
  @IsOptional()
  @IsEnum(ReportStatus)
  status?: ReportStatus;

  @IsOptional()
  @IsInt()
  resolvedByUserId?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
