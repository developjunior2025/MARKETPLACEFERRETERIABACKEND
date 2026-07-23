import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { SearchQueryLog } from './entities/search-query-log.entity';
import { SearchResultClick } from './entities/search-result-click.entity';
import { CreateSearchQueryLogDto } from './dto/create-search-query-log.dto';
import { CreateSearchResultClickDto } from './dto/create-search-result-click.dto';
import { ProductMaster } from '../products/entities/product-master.entity';
import { Company } from '../companies/entities/company.entity';
import { CompanyLocation } from '../companies/entities/company-location.entity';
import { CompanyVerification } from '../companies/entities/company-verification.entity';
import { ReputationScore } from '../reviews/entities/reputation-score.entity';

interface SearchCatalogParams {
  query?: string;
  type?: string;
  city?: string;
}

@Injectable()
export class SearchService {
  constructor(
    @InjectRepository(SearchQueryLog)
    private readonly queryLogRepository: Repository<SearchQueryLog>,
    @InjectRepository(SearchResultClick)
    private readonly resultClickRepository: Repository<SearchResultClick>,
    @InjectRepository(ProductMaster)
    private readonly productRepository: Repository<ProductMaster>,
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,
    @InjectRepository(CompanyLocation)
    private readonly locationRepository: Repository<CompanyLocation>,
    @InjectRepository(CompanyVerification)
    private readonly verificationRepository: Repository<CompanyVerification>,
    @InjectRepository(ReputationScore)
    private readonly reputationRepository: Repository<ReputationScore>,
  ) {}

  async searchCatalog({ query, type, city }: SearchCatalogParams) {
    const normalizedQuery = query?.trim();
    const normalizedCity = city?.trim();
    const searchLike = normalizedQuery ? `%${normalizedQuery}%` : '%';

    const [products, companies] = await Promise.all([
      type === 'company'
        ? Promise.resolve([])
        : this.productRepository.find({
            where: [
              { name: Like(searchLike) },
              { description: Like(searchLike) },
              { sku: Like(searchLike) },
            ],
            relations: { category: true, subcategory: true, brand: true },
            order: { createdAt: 'DESC' },
            take: 12,
          }),
      type === 'product'
        ? Promise.resolve([])
        : this.companyRepository.find({
            where: [
              { name: Like(searchLike) },
              { description: Like(searchLike) },
            ],
            order: { createdAt: 'DESC' },
            take: 12,
          }),
    ]);

    const companyIds = companies.map((company) => company.id);
    const [locations, verifications, reputations] = companyIds.length
      ? await Promise.all([
          this.locationRepository.find({ relations: { company: true } }),
          this.verificationRepository.find({ relations: { company: true } }),
          this.reputationRepository.find(),
        ])
      : [[], [], []];

    const locationMap = new Map<number, CompanyLocation>();
    locations
      .filter((location) => companyIds.includes(location.company?.id))
      .forEach((location) => {
      const companyId = location.company?.id;
      if (!companyId) {
        return;
      }

      const current = locationMap.get(companyId);
      if (!current || location.isMain) {
        locationMap.set(companyId, location);
      }
    });

    const verificationMap = new Map<number, CompanyVerification>();
    verifications
      .filter((verification) => companyIds.includes(verification.company?.id))
      .forEach((verification) => {
      const companyId = verification.company?.id;
      if (companyId) {
        verificationMap.set(companyId, verification);
      }
    });

    const reputationMap = new Map<number, ReputationScore>();
    reputations
      .filter((reputation) => reputation.targetType === 'company')
      .forEach((reputation) => reputationMap.set(reputation.targetId, reputation));

    const filteredCompanies = companies.filter((company) => {
      if (!normalizedCity) {
        return true;
      }

      const location = locationMap.get(company.id);
      if (!location) {
        return false;
      }

      return [location.city, location.state, location.country]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedCity!.toLowerCase()));
    });

    return {
      query: normalizedQuery ?? '',
      products,
      companies: filteredCompanies.map((company) => ({
        company,
        mainLocation: locationMap.get(company.id) ?? null,
        verification: verificationMap.get(company.id) ?? null,
        reputation: reputationMap.get(company.id) ?? null,
      })),
      totalResults: products.length + filteredCompanies.length,
    };
  }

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
