import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SearchQueryLog } from './entities/search-query-log.entity';
import { SearchResultClick } from './entities/search-result-click.entity';
import { CreateSearchQueryLogDto } from './dto/create-search-query-log.dto';
import { CreateSearchResultClickDto } from './dto/create-search-result-click.dto';

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(SearchQueryLog)
    private readonly queryLogRepository: Repository<SearchQueryLog>,
    @InjectRepository(SearchResultClick)
    private readonly resultClickRepository: Repository<SearchResultClick>,
  ) {}

  logQuery(dto: CreateSearchQueryLogDto): Promise<SearchQueryLog> {
    const log = this.queryLogRepository.create({
      queryText: dto.queryText,
      filtersJson: dto.filtersJson,
      resultsCount: dto.resultsCount,
      sessionId: dto.sessionId,
      user: dto.userId ? { id: dto.userId } : undefined,
    });
    return this.queryLogRepository.save(log);
  }

  findRecentQueries(limit = 50): Promise<SearchQueryLog[]> {
    return this.queryLogRepository.find({
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async registerClick(
    queryLogId: number,
    dto: CreateSearchResultClickDto,
  ): Promise<SearchResultClick> {
    const log = await this.queryLogRepository.findOne({
      where: { id: queryLogId },
    });
    if (!log) {
      throw new NotFoundException(`Búsqueda ${queryLogId} no encontrada`);
    }
    const click = this.resultClickRepository.create({
      resultType: dto.resultType,
      resultId: dto.resultId,
      position: dto.position,
      searchQueryLog: { id: queryLogId },
    });
    return this.resultClickRepository.save(click);
  }
}
