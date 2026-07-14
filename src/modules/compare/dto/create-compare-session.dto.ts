import { IsArray, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { CompareType } from '../entities/compare-session.entity';

export class CreateCompareSessionDto {
  @IsOptional()
  @IsInt()
  userId?: number;

  @IsString()
  sessionToken: string;

  @IsEnum(CompareType)
  compareType: CompareType;

  @IsArray()
  itemIdsJson: number[];
}
