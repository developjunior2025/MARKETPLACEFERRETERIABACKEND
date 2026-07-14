import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { SearchQueryLog } from './entities/search-query-log.entity';
import { SearchResultClick } from './entities/search-result-click.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SearchQueryLog, SearchResultClick])],
  controllers: [SearchController],
  providers: [SearchService],
  exports: [TypeOrmModule, SearchService],
})
export class SearchModule {}
