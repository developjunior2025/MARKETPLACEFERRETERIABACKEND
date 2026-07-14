import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SupportTicket } from './entities/support-ticket.entity';
import { CreateSupportTicketDto } from './dto/create-support-ticket.dto';
import { UpdateSupportTicketDto } from './dto/update-support-ticket.dto';

@Injectable()
export class SupportService {
  constructor(
    @InjectRepository(SupportTicket)
    private readonly supportTicketRepository: Repository<SupportTicket>,
  ) {}

  create(dto: CreateSupportTicketDto): Promise<SupportTicket> {
    const ticket = this.supportTicketRepository.create({
      subject: dto.subject,
      description: dto.description,
      category: dto.category,
      priority: dto.priority,
      user: { id: dto.userId },
    });
    return this.supportTicketRepository.save(ticket);
  }

  findAll(): Promise<SupportTicket[]> {
    return this.supportTicketRepository.find({ relations: { user: true } });
  }

  findByUser(userId: number): Promise<SupportTicket[]> {
    return this.supportTicketRepository.find({
      where: { user: { id: userId } },
    });
  }

  async findOne(id: number): Promise<SupportTicket> {
    const ticket = await this.supportTicketRepository.findOne({
      where: { id },
      relations: { user: true },
    });
    if (!ticket) {
      throw new NotFoundException(`Ticket de soporte ${id} no encontrado`);
    }
    return ticket;
  }

  async update(
    id: number,
    dto: UpdateSupportTicketDto,
  ): Promise<SupportTicket> {
    const ticket = await this.findOne(id);
    Object.assign(ticket, dto);
    return this.supportTicketRepository.save(ticket);
  }
}
