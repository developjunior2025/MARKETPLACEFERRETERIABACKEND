import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report } from './entities/report.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';

@Injectable()
export class ModerationService {
  constructor(
    @InjectRepository(Report)
    private readonly reportRepository: Repository<Report>,
  ) {}

  create(dto: CreateReportDto): Promise<Report> {
    const report = this.reportRepository.create({
      targetType: dto.targetType,
      targetId: dto.targetId,
      reason: dto.reason,
      reporter: dto.reporterUserId ? { id: dto.reporterUserId } : undefined,
    });
    return this.reportRepository.save(report);
  }

  findAll(status?: string): Promise<Report[]> {
    return this.reportRepository.find({
      where: status ? { status: status as Report['status'] } : undefined,
      relations: { reporter: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Report> {
    const report = await this.reportRepository.findOne({
      where: { id },
      relations: { reporter: true },
    });
    if (!report) {
      throw new NotFoundException(`Reporte ${id} no encontrado`);
    }
    return report;
  }

  async update(id: number, dto: UpdateReportDto): Promise<Report> {
    const report = await this.findOne(id);
    if (dto.status) {
      report.status = dto.status;
    }
    if (dto.notes !== undefined) {
      report.notes = dto.notes;
    }
    if (dto.resolvedByUserId) {
      report.resolvedBy = { id: dto.resolvedByUserId } as Report['resolvedBy'];
      report.resolvedAt = new Date();
    }
    return this.reportRepository.save(report);
  }
}
