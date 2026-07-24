import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private readonly auditLogRepository: Repository<AuditLog>,
  ) {}

  create(dto: CreateAuditLogDto): Promise<AuditLog> {
    const log = this.auditLogRepository.create({
      action: dto.action,
      entityType: dto.entityType,
      entityId: dto.entityId,
      metadataJson: dto.metadataJson,
      ipAddress: dto.ipAddress,
      actor: dto.actorUserId ? { id: dto.actorUserId } : undefined,
    });
    return this.auditLogRepository.save(log);
  }

  findByEntity(entityType: string, entityId: number): Promise<AuditLog[]> {
    return this.auditLogRepository.find({
      where: { entityType, entityId },
      order: { createdAt: 'DESC' },
    });
  }

  findRecent(limit = 100): Promise<AuditLog[]> {
    return this.auditLogRepository.find({
      order: { createdAt: 'DESC' },
      take: limit,
      relations: { actor: true },
    });
  }

  findByActor(actorUserId: number, limit = 100): Promise<AuditLog[]> {
    return this.auditLogRepository.find({
      where: { actor: { id: actorUserId } },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}
