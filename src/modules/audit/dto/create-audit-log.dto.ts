import { IsInt, IsObject, IsOptional, IsString } from 'class-validator';

export class CreateAuditLogDto {
  @IsOptional()
  @IsInt()
  actorUserId?: number;

  @IsString()
  action: string;

  @IsString()
  entityType: string;

  @IsOptional()
  @IsInt()
  entityId?: number;

  @IsOptional()
  @IsObject()
  metadataJson?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  ipAddress?: string;
}
