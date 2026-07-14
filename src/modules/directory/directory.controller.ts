import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { DirectoryService } from './directory.service';
import { CreateDirectoryListingDto } from './dto/create-directory-listing.dto';
import { UpdateDirectoryListingDto } from './dto/update-directory-listing.dto';

@Controller('directory-listings')
export class DirectoryController {
  constructor(private readonly directoryService: DirectoryService) {}

  @Post()
  create(@Body() dto: CreateDirectoryListingDto) {
    return this.directoryService.create(dto);
  }

  @Get()
  findAll() {
    return this.directoryService.findAll();
  }

  @Get('by-company/:companyId')
  findByCompany(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.directoryService.findByCompany(companyId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.directoryService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDirectoryListingDto,
  ) {
    return this.directoryService.update(id, dto);
  }

  @Post(':id/view')
  registerView(@Param('id', ParseIntPipe) id: number) {
    return this.directoryService.registerView(id);
  }
}
