import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from './entities/lead.entity';
import { LeadActivity } from './entities/lead-activity.entity';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { CreateLeadActivityDto } from './dto/create-lead-activity.dto';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead)
    private readonly leadRepository: Repository<Lead>,
    @InjectRepository(LeadActivity)
    private readonly leadActivityRepository: Repository<LeadActivity>,
  ) {}

  create(dto: CreateLeadDto): Promise<Lead> {
    const lead = this.leadRepository.create({
      sourceType: dto.sourceType,
      sourceId: dto.sourceId,
      contactName: dto.contactName,
      contactEmail: dto.contactEmail,
      contactPhone: dto.contactPhone,
      priority: dto.priority,
      company: dto.companyId ? { id: dto.companyId } : undefined,
    });
    return this.leadRepository.save(lead);
  }

  findAll(): Promise<Lead[]> {
    return this.leadRepository.find({ relations: { company: true } });
  }

  findByCompany(companyId: number): Promise<Lead[]> {
    return this.leadRepository.find({ where: { company: { id: companyId } } });
  }

  async findOne(id: number): Promise<Lead> {
    const lead = await this.leadRepository.findOne({
      where: { id },
      relations: { company: true },
    });
    if (!lead) {
      throw new NotFoundException(`Lead ${id} no encontrado`);
    }
    return lead;
  }

  async update(id: number, dto: UpdateLeadDto): Promise<Lead> {
    const lead = await this.findOne(id);
    Object.assign(lead, dto);
    return this.leadRepository.save(lead);
  }

  async addActivity(
    leadId: number,
    dto: CreateLeadActivityDto,
  ): Promise<LeadActivity> {
    await this.findOne(leadId);
    const activity = this.leadActivityRepository.create({
      activityType: dto.activityType,
      description: dto.description,
      lead: { id: leadId },
      performedBy: dto.performedByUserId
        ? { id: dto.performedByUserId }
        : undefined,
    });
    return this.leadActivityRepository.save(activity);
  }

  listActivities(leadId: number): Promise<LeadActivity[]> {
    return this.leadActivityRepository.find({
      where: { lead: { id: leadId } },
      order: { createdAt: 'DESC' },
    });
  }
}
