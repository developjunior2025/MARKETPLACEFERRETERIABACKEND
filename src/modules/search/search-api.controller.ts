import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchApiController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  search(
    @Query('q') query?: string,
    @Query('type') type?: string,
    @Query('city') city?: string,
  ) {
    return this.searchService.searchCatalog({ query, type, city });
  }
}
