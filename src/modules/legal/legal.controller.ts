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
import { LegalService } from './legal.service';
import { CreateLegalDocumentDto } from './dto/create-legal-document.dto';
import { LegalDocumentType } from './entities/legal-document.entity';

@Controller('legal-documents')
export class LegalController {
  constructor(private readonly legalService: LegalService) {}

  @Post()
  create(@Body() dto: CreateLegalDocumentDto) {
    return this.legalService.create(dto);
  }

  @Get('active')
  findActive(@Query('type') type: LegalDocumentType) {
    return this.legalService.findActive(type);
  }

  @Get()
  findVersions(@Query('type') type: LegalDocumentType) {
    return this.legalService.findVersions(type);
  }

  @Patch(':id/publish')
  publish(@Param('id', ParseIntPipe) id: number) {
    return this.legalService.publish(id);
  }
}
