import { IsDateString, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { DocumentOwnerType } from '../entities/platform-document.entity';

export class CreatePlatformDocumentDto {
  @IsEnum(DocumentOwnerType)
  ownerType: DocumentOwnerType;

  @IsInt()
  ownerId: number;

  @IsString()
  docType: string;

  @IsString()
  fileUrl: string;

  @IsOptional()
  @IsString()
  fileName?: string;

  @IsOptional()
  @IsInt()
  fileSizeBytes?: number;

  @IsOptional()
  @IsString()
  mimeType?: string;

  @IsOptional()
  @IsDateString()
  issuedAt?: string;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
