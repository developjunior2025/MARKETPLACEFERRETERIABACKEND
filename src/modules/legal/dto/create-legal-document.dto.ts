import { IsEnum, IsString } from 'class-validator';
import { LegalDocumentType } from '../entities/legal-document.entity';

export class CreateLegalDocumentDto {
  @IsEnum(LegalDocumentType)
  type: LegalDocumentType;

  @IsString()
  title: string;

  @IsString()
  version: string;

  @IsString()
  content: string;
}
