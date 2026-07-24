import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuoteRequest } from './entities/quote-request.entity';
import { QuoteRequestLine } from './entities/quote-request-line.entity';
import { QuoteResponse } from './entities/quote-response.entity';
import { QuoteComparison } from './entities/quote-comparison.entity';
import { CreateQuoteRequestDto } from './dto/create-quote-request.dto';
import { UpdateQuoteRequestDto } from './dto/update-quote-request.dto';
import { CreateQuoteRequestLineDto } from './dto/create-quote-request-line.dto';
import { CreateQuoteResponseDto } from './dto/create-quote-response.dto';
import { UpdateQuoteResponseDto } from './dto/update-quote-response.dto';
import { CreateQuoteComparisonDto } from './dto/create-quote-comparison.dto';

@Injectable()
export class QuotesService {
  constructor(
    @InjectRepository(QuoteRequest)
    private readonly quoteRequestRepository: Repository<QuoteRequest>,
    @InjectRepository(QuoteRequestLine)
    private readonly quoteRequestLineRepository: Repository<QuoteRequestLine>,
    @InjectRepository(QuoteResponse)
    private readonly quoteResponseRepository: Repository<QuoteResponse>,
    @InjectRepository(QuoteComparison)
    private readonly quoteComparisonRepository: Repository<QuoteComparison>,
  ) {}

  create(dto: CreateQuoteRequestDto): Promise<QuoteRequest> {
    const quoteRequest = this.quoteRequestRepository.create({
      title: dto.title,
      description: dto.description,
      deliveryCity: dto.deliveryCity,
      expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
      requester: { id: dto.requesterUserId },
    });
    return this.quoteRequestRepository.save(quoteRequest);
  }

  findAll(requesterUserId?: number): Promise<QuoteRequest[]> {
    return this.quoteRequestRepository.find({
      where: requesterUserId
        ? { requester: { id: requesterUserId } }
        : undefined,
      relations: { requester: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<QuoteRequest> {
    const quoteRequest = await this.quoteRequestRepository.findOne({
      where: { id },
      relations: { requester: true },
    });
    if (!quoteRequest) {
      throw new NotFoundException(
        `Solicitud de cotización ${id} no encontrada`,
      );
    }
    return quoteRequest;
  }

  async update(id: number, dto: UpdateQuoteRequestDto): Promise<QuoteRequest> {
    const quoteRequest = await this.findOne(id);
    Object.assign(quoteRequest, dto);
    return this.quoteRequestRepository.save(quoteRequest);
  }

  async remove(id: number): Promise<void> {
    const quoteRequest = await this.findOne(id);
    await this.quoteRequestRepository.remove(quoteRequest);
  }

  async addLine(
    quoteRequestId: number,
    dto: CreateQuoteRequestLineDto,
  ): Promise<QuoteRequestLine> {
    await this.findOne(quoteRequestId);
    const line = this.quoteRequestLineRepository.create({
      productNameFreeText: dto.productNameFreeText,
      quantity: dto.quantity,
      unitOfMeasure: dto.unitOfMeasure,
      notes: dto.notes,
      quoteRequest: { id: quoteRequestId },
      product: dto.productId ? { id: dto.productId } : undefined,
    });
    return this.quoteRequestLineRepository.save(line);
  }

  listLines(quoteRequestId: number): Promise<QuoteRequestLine[]> {
    return this.quoteRequestLineRepository.find({
      where: { quoteRequest: { id: quoteRequestId } },
      relations: { product: true },
    });
  }

  async addResponse(
    quoteRequestId: number,
    dto: CreateQuoteResponseDto,
  ): Promise<QuoteResponse> {
    await this.findOne(quoteRequestId);
    const response = this.quoteResponseRepository.create({
      message: dto.message,
      amount: dto.amount,
      quoteRequest: { id: quoteRequestId },
      company: { id: dto.companyId },
    });
    return this.quoteResponseRepository.save(response);
  }

  listResponses(quoteRequestId: number): Promise<QuoteResponse[]> {
    return this.quoteResponseRepository.find({
      where: { quoteRequest: { id: quoteRequestId } },
      relations: { company: true },
    });
  }

  findResponsesByCompany(companyId: number): Promise<QuoteResponse[]> {
    return this.quoteResponseRepository.find({
      where: { company: { id: companyId } },
      relations: { company: true, quoteRequest: true },
      order: { createdAt: 'DESC' },
    });
  }

  async updateResponse(
    responseId: number,
    dto: UpdateQuoteResponseDto,
  ): Promise<QuoteResponse> {
    const response = await this.quoteResponseRepository.findOne({
      where: { id: responseId },
    });
    if (!response) {
      throw new NotFoundException(`Respuesta ${responseId} no encontrada`);
    }
    Object.assign(response, dto);
    if (dto.status) {
      response.respondedAt = new Date();
    }
    return this.quoteResponseRepository.save(response);
  }

  async addComparison(
    quoteRequestId: number,
    dto: CreateQuoteComparisonDto,
  ): Promise<QuoteComparison> {
    await this.findOne(quoteRequestId);
    const comparison = this.quoteComparisonRepository.create({
      comparedResponseIds: dto.comparedResponseIds,
      quoteRequest: { id: quoteRequestId },
      createdBy: dto.createdByUserId ? { id: dto.createdByUserId } : undefined,
    });
    return this.quoteComparisonRepository.save(comparison);
  }

  listComparisons(quoteRequestId: number): Promise<QuoteComparison[]> {
    return this.quoteComparisonRepository.find({
      where: { quoteRequest: { id: quoteRequestId } },
    });
  }
}
