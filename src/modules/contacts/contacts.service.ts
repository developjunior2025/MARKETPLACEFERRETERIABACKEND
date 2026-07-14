import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactRequest } from './entities/contact-request.entity';
import { CreateContactRequestDto } from './dto/create-contact-request.dto';
import { UpdateContactRequestDto } from './dto/update-contact-request.dto';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(ContactRequest)
    private readonly contactRequestRepository: Repository<ContactRequest>,
  ) {}

  create(dto: CreateContactRequestDto): Promise<ContactRequest> {
    const contactRequest = this.contactRequestRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
      message: dto.message,
      source: dto.source,
      company: { id: dto.companyId },
      user: dto.userId ? { id: dto.userId } : undefined,
    });
    return this.contactRequestRepository.save(contactRequest);
  }

  findAll(): Promise<ContactRequest[]> {
    return this.contactRequestRepository.find({
      relations: { company: true, user: true },
    });
  }

  findByCompany(companyId: number): Promise<ContactRequest[]> {
    return this.contactRequestRepository.find({
      where: { company: { id: companyId } },
    });
  }

  async findOne(id: number): Promise<ContactRequest> {
    const contactRequest = await this.contactRequestRepository.findOne({
      where: { id },
      relations: { company: true, user: true },
    });
    if (!contactRequest) {
      throw new NotFoundException(`Solicitud de contacto ${id} no encontrada`);
    }
    return contactRequest;
  }

  async update(
    id: number,
    dto: UpdateContactRequestDto,
  ): Promise<ContactRequest> {
    const contactRequest = await this.findOne(id);
    contactRequest.status = dto.status;
    return this.contactRequestRepository.save(contactRequest);
  }
}
