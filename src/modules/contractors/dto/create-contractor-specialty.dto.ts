import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class SpecialtyCertificationDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  expiry?: string;
}

class SpecialtyDocumentDto {
  @IsString()
  title: string;
}

export class CreateContractorSpecialtyDto {
  @IsString()
  title: string;

  @IsString()
  level: string;

  @IsInt()
  yearsExperience: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  skillsJson?: string[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SpecialtyCertificationDto)
  certificationsJson?: SpecialtyCertificationDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SpecialtyDocumentDto)
  documentsJson?: SpecialtyDocumentDto[];
}
