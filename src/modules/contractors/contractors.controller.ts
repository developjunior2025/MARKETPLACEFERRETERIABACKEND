import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ContractorsService } from './contractors.service';
import { CreateContractorPortfolioItemDto } from './dto/create-contractor-portfolio-item.dto';
import { CreateContractorServiceDto } from './dto/create-contractor-service.dto';
import { CreateContractorSpecialtyDto } from './dto/create-contractor-specialty.dto';
import { UpdateContractorPortfolioItemDto } from './dto/update-contractor-portfolio-item.dto';
import { UpdateContractorServiceDto } from './dto/update-contractor-service.dto';
import { UpdateContractorSpecialtyDto } from './dto/update-contractor-specialty.dto';

@Controller('contractors')
export class ContractorsController {
  constructor(private readonly contractorsService: ContractorsService) {}

  @Get(':userId/specialties')
  listSpecialties(@Param('userId', ParseIntPipe) userId: number) {
    return this.contractorsService.listSpecialties(userId);
  }

  @Post(':userId/specialties')
  createSpecialty(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() dto: CreateContractorSpecialtyDto,
  ) {
    return this.contractorsService.createSpecialty(userId, dto);
  }

  @Patch(':userId/specialties/:specialtyId')
  updateSpecialty(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('specialtyId', ParseIntPipe) specialtyId: number,
    @Body() dto: UpdateContractorSpecialtyDto,
  ) {
    return this.contractorsService.updateSpecialty(userId, specialtyId, dto);
  }

  @Get(':userId/portfolio')
  listPortfolio(@Param('userId', ParseIntPipe) userId: number) {
    return this.contractorsService.listPortfolio(userId);
  }

  @Post(':userId/portfolio')
  createPortfolioItem(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() dto: CreateContractorPortfolioItemDto,
  ) {
    return this.contractorsService.createPortfolioItem(userId, dto);
  }

  @Patch(':userId/portfolio/:portfolioItemId')
  updatePortfolioItem(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('portfolioItemId', ParseIntPipe) portfolioItemId: number,
    @Body() dto: UpdateContractorPortfolioItemDto,
  ) {
    return this.contractorsService.updatePortfolioItem(userId, portfolioItemId, dto);
  }

  @Get(':userId/services')
  listServices(@Param('userId', ParseIntPipe) userId: number) {
    return this.contractorsService.listServices(userId);
  }

  @Post(':userId/services')
  createService(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() dto: CreateContractorServiceDto,
  ) {
    return this.contractorsService.createService(userId, dto);
  }

  @Patch(':userId/services/:serviceId')
  updateService(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('serviceId', ParseIntPipe) serviceId: number,
    @Body() dto: UpdateContractorServiceDto,
  ) {
    return this.contractorsService.updateService(userId, serviceId, dto);
  }
}
