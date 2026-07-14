import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  LegalDocument,
  LegalDocumentType,
} from './entities/legal-document.entity';
import { CreateLegalDocumentDto } from './dto/create-legal-document.dto';

@Injectable()
export class LegalService {
  constructor(
    @InjectRepository(LegalDocument)
    private readonly legalDocumentRepository: Repository<LegalDocument>,
  ) {}

  create(dto: CreateLegalDocumentDto): Promise<LegalDocument> {
    const document = this.legalDocumentRepository.create(dto);
    return this.legalDocumentRepository.save(document);
  }

  async findActive(type: LegalDocumentType): Promise<LegalDocument> {
    const document = await this.legalDocumentRepository.findOne({
      where: { type, isActive: true },
      order: { createdAt: 'DESC' },
    });
    if (!document) {
      throw new NotFoundException(`No hay documento legal activo para ${type}`);
    }
    return document;
  }

  findVersions(type: LegalDocumentType): Promise<LegalDocument[]> {
    return this.legalDocumentRepository.find({
      where: { type },
      order: { createdAt: 'DESC' },
    });
  }

  async publish(id: number): Promise<LegalDocument> {
    const document = await this.legalDocumentRepository.findOne({
      where: { id },
    });
    if (!document) {
      throw new NotFoundException(`Documento legal ${id} no encontrado`);
    }
    await this.legalDocumentRepository.update(
      { type: document.type, isActive: true },
      { isActive: false },
    );
    document.isActive = true;
    document.publishedAt = new Date();
    return this.legalDocumentRepository.save(document);
  }
}
