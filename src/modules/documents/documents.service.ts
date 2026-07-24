import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentOwnerType, PlatformDocument } from './entities/platform-document.entity';
import { CreatePlatformDocumentDto } from './dto/create-platform-document.dto';
import { UpdatePlatformDocumentDto } from './dto/update-platform-document.dto';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(PlatformDocument)
    private readonly documentRepository: Repository<PlatformDocument>,
  ) {}

  create(dto: CreatePlatformDocumentDto): Promise<PlatformDocument> {
    const document = this.documentRepository.create({
      ...dto,
      issuedAt: dto.issuedAt ? new Date(dto.issuedAt) : undefined,
      expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
    });
    return this.documentRepository.save(document);
  }

  findAll(filters: {
    ownerType?: DocumentOwnerType;
    ownerId?: number;
    status?: string;
  }): Promise<PlatformDocument[]> {
    return this.documentRepository.find({
      where: {
        ...(filters.ownerType ? { ownerType: filters.ownerType } : {}),
        ...(filters.ownerId ? { ownerId: filters.ownerId } : {}),
        ...(filters.status ? { status: filters.status as PlatformDocument['status'] } : {}),
      },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<PlatformDocument> {
    const document = await this.documentRepository.findOne({ where: { id } });
    if (!document) {
      throw new NotFoundException(`Documento ${id} no encontrado`);
    }
    return document;
  }

  async update(id: number, dto: UpdatePlatformDocumentDto): Promise<PlatformDocument> {
    const document = await this.findOne(id);
    if (dto.status) {
      document.status = dto.status;
    }
    if (dto.reviewedByUserId) {
      document.reviewedBy = { id: dto.reviewedByUserId } as PlatformDocument['reviewedBy'];
      document.reviewedAt = new Date();
    }
    return this.documentRepository.save(document);
  }

  async remove(id: number): Promise<void> {
    const document = await this.findOne(id);
    await this.documentRepository.remove(document);
  }
}
