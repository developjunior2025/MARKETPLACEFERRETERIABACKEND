import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AuditService } from './audit.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';

@Controller('audit-logs')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Post()
  create(@Body() dto: CreateAuditLogDto) {
    return this.auditService.create(dto);
  }

  @Get()
  find(
    @Query('entityType') entityType?: string,
    @Query('entityId') entityId?: string,
    @Query('actorUserId') actorUserId?: string,
    @Query('limit') limit?: string,
  ) {
    if (entityType && entityId) {
      return this.auditService.findByEntity(entityType, parseInt(entityId, 10));
    }
    if (actorUserId) {
      return this.auditService.findByActor(
        parseInt(actorUserId, 10),
        limit ? parseInt(limit, 10) : undefined,
      );
    }
    return this.auditService.findRecent(
      limit ? parseInt(limit, 10) : undefined,
    );
  }
}
