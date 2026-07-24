import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { QuotesService } from './quotes.service';
import { CreateQuoteRequestDto } from './dto/create-quote-request.dto';
import { UpdateQuoteRequestDto } from './dto/update-quote-request.dto';
import { CreateQuoteRequestLineDto } from './dto/create-quote-request-line.dto';
import { CreateQuoteResponseDto } from './dto/create-quote-response.dto';
import { UpdateQuoteResponseDto } from './dto/update-quote-response.dto';
import { CreateQuoteComparisonDto } from './dto/create-quote-comparison.dto';

@Controller('quote-requests')
export class QuotesController {
  constructor(private readonly quotesService: QuotesService) {}

  @Post()
  create(@Body() dto: CreateQuoteRequestDto) {
    return this.quotesService.create(dto);
  }

  @Get()
  findAll(@Query('requesterUserId') requesterUserId?: string) {
    return this.quotesService.findAll(
      requesterUserId ? Number(requesterUserId) : undefined,
    );
  }

  @Get('responses')
  findResponsesByCompany(@Query('companyId', ParseIntPipe) companyId: number) {
    return this.quotesService.findResponsesByCompany(companyId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.quotesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateQuoteRequestDto,
  ) {
    return this.quotesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.quotesService.remove(id);
  }

  @Post(':id/lines')
  addLine(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateQuoteRequestLineDto,
  ) {
    return this.quotesService.addLine(id, dto);
  }

  @Get(':id/lines')
  listLines(@Param('id', ParseIntPipe) id: number) {
    return this.quotesService.listLines(id);
  }

  @Post(':id/responses')
  addResponse(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateQuoteResponseDto,
  ) {
    return this.quotesService.addResponse(id, dto);
  }

  @Get(':id/responses')
  listResponses(@Param('id', ParseIntPipe) id: number) {
    return this.quotesService.listResponses(id);
  }

  @Patch('responses/:responseId')
  updateResponse(
    @Param('responseId', ParseIntPipe) responseId: number,
    @Body() dto: UpdateQuoteResponseDto,
  ) {
    return this.quotesService.updateResponse(responseId, dto);
  }

  @Post(':id/comparisons')
  addComparison(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateQuoteComparisonDto,
  ) {
    return this.quotesService.addComparison(id, dto);
  }

  @Get(':id/comparisons')
  listComparisons(@Param('id', ParseIntPipe) id: number) {
    return this.quotesService.listComparisons(id);
  }
}
