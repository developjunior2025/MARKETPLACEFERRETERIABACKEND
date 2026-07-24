import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { ReportTargetType } from '../entities/report.entity';

export class CreateReportDto {
  @IsOptional()
  @IsInt()
  reporterUserId?: number;

  @IsEnum(ReportTargetType)
  targetType: ReportTargetType;

  @IsInt()
  targetId: number;

  @IsString()
  reason: string;
}
