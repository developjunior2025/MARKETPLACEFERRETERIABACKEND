import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { SearchService } from './search.service';
import { CreateSearchQueryLogDto } from './dto/create-search-query-log.dto';
import { CreateSearchResultClickDto } from './dto/create-search-result-click.dto';

@Controller('search-logs')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post()
  logQuery(@Body() dto: CreateSearchQueryLogDto) {
    return this.searchService.logQuery(dto);
  }

  @Get()
  findRecentQueries(@Query('limit') limit?: string) {
    return this.searchService.findRecentQueries(
      limit ? parseInt(limit, 10) : undefined,
    );
  }

  @Post(':id/clicks')
  registerClick(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateSearchResultClickDto,
  ) {
    return this.searchService.registerClick(id, dto);
  }
}
