import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CompareService } from './compare.service';
import { CreateCompareSessionDto } from './dto/create-compare-session.dto';
import { UpdateCompareSessionDto } from './dto/update-compare-session.dto';

@Controller('compare-sessions')
export class CompareController {
  constructor(private readonly compareService: CompareService) {}

  @Post()
  create(@Body() dto: CreateCompareSessionDto) {
    return this.compareService.create(dto);
  }

  @Get()
  findByToken(@Query('sessionToken') sessionToken: string) {
    return this.compareService.findByToken(sessionToken);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCompareSessionDto,
  ) {
    return this.compareService.update(id, dto);
  }
}
