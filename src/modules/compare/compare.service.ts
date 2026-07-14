import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CompareSession } from './entities/compare-session.entity';
import { CreateCompareSessionDto } from './dto/create-compare-session.dto';
import { UpdateCompareSessionDto } from './dto/update-compare-session.dto';

@Injectable()
export class CompareService {
  constructor(
    @InjectRepository(CompareSession)
    private readonly compareSessionRepository: Repository<CompareSession>,
  ) {}

  create(dto: CreateCompareSessionDto): Promise<CompareSession> {
    const session = this.compareSessionRepository.create({
      sessionToken: dto.sessionToken,
      compareType: dto.compareType,
      itemIdsJson: dto.itemIdsJson,
      user: dto.userId ? { id: dto.userId } : undefined,
    });
    return this.compareSessionRepository.save(session);
  }

  async findByToken(sessionToken: string): Promise<CompareSession> {
    const session = await this.compareSessionRepository.findOne({
      where: { sessionToken },
    });
    if (!session) {
      throw new NotFoundException(
        `Sesión de comparación ${sessionToken} no encontrada`,
      );
    }
    return session;
  }

  async update(
    id: number,
    dto: UpdateCompareSessionDto,
  ): Promise<CompareSession> {
    const session = await this.compareSessionRepository.findOne({
      where: { id },
    });
    if (!session) {
      throw new NotFoundException(`Sesión de comparación ${id} no encontrada`);
    }
    session.itemIdsJson = dto.itemIdsJson;
    return this.compareSessionRepository.save(session);
  }
}
