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
import { DocumentsService } from './documents.service';
import { CreatePlatformDocumentDto } from './dto/create-platform-document.dto';
import { UpdatePlatformDocumentDto } from './dto/update-platform-document.dto';
import { DocumentOwnerType } from './entities/platform-document.entity';

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  create(@Body() dto: CreatePlatformDocumentDto) {
    return this.documentsService.create(dto);
  }

  @Get()
  findAll(
    @Query('ownerType') ownerType?: DocumentOwnerType,
    @Query('ownerId') ownerId?: string,
    @Query('status') status?: string,
  ) {
    return this.documentsService.findAll({
      ownerType,
      ownerId: ownerId ? Number(ownerId) : undefined,
      status,
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePlatformDocumentDto,
  ) {
    return this.documentsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.documentsService.remove(id);
  }
}
