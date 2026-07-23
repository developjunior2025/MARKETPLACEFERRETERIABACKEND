import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { SearchApiController } from './search-api.controller';
import { SearchQueryLog } from './entities/search-query-log.entity';
import { SearchResultClick } from './entities/search-result-click.entity';
import { ProductMaster } from '../products/entities/product-master.entity';
import { Company } from '../companies/entities/company.entity';
import { CompanyLocation } from '../companies/entities/company-location.entity';
import { CompanyVerification } from '../companies/entities/company-verification.entity';
import { ReputationScore } from '../reviews/entities/reputation-score.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SearchQueryLog,
      SearchResultClick,
      ProductMaster,
      Company,
      CompanyLocation,
      CompanyVerification,
      ReputationScore,
    ]),
  ],
  controllers: [SearchController, SearchApiController],
  providers: [SearchService],
  exports: [TypeOrmModule, SearchService],
})
export class SearchModule {}
