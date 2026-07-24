import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExportJob, ExportJobStatus } from './entities/export-job.entity';
import { CreateExportJobDto } from './dto/create-export-job.dto';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(ExportJob)
    private readonly exportJobRepository: Repository<ExportJob>,
  ) {}

  async create(dto: CreateExportJobDto): Promise<ExportJob> {
    const job = this.exportJobRepository.create({
      reportType: dto.reportType,
      filtersJson: dto.filtersJson,
      requestedBy: dto.requestedByUserId ? { id: dto.requestedByUserId } : undefined,
      status: ExportJobStatus.COMPLETED,
      fileUrl: `#export/${dto.reportType}-${Date.now()}.csv`,
      completedAt: new Date(),
    });
    return this.exportJobRepository.save(job);
  }

  findAll(): Promise<ExportJob[]> {
    return this.exportJobRepository.find({
      relations: { requestedBy: true },
      order: { createdAt: 'DESC' },
    });
  }
}
