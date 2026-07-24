import { IsEnum, IsInt, IsOptional } from 'class-validator';
import { DocumentStatus } from '../entities/platform-document.entity';

export class UpdatePlatformDocumentDto {
  @IsOptional()
  @IsEnum(DocumentStatus)
  status?: DocumentStatus;

  @IsOptional()
  @IsInt()
  reviewedByUserId?: number;
}
