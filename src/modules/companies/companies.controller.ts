import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CreateCompanyLocationDto } from './dto/create-company-location.dto';
import { CreateCompanyBranchDto } from './dto/create-company-branch.dto';
import { CreateCompanyCertificationDto } from './dto/create-company-certification.dto';
import { CreateCompanyBadgeDto } from './dto/create-company-badge.dto';
import { CreateCompanyCoverageDto } from './dto/create-company-coverage.dto';
import { UpdateVerificationDto } from './dto/update-verification.dto';
import { UpdateHardwareStoreProfileDto } from './dto/update-hardware-store-profile.dto';
import { UpdateSupplierProfileDto } from './dto/update-supplier-profile.dto';
import { UpdateCompanyBranchDto } from './dto/update-company-branch.dto';
import { UpdateCompanyCertificationDto } from './dto/update-company-certification.dto';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  create(@Body() dto: CreateCompanyDto) {
    return this.companiesService.create(dto);
  }

  @Get()
  findAll() {
    return this.companiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCompanyDto) {
    return this.companiesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.remove(id);
  }

  @Get(':id/hardware-store-profile')
  getHardwareStoreProfile(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.getOrCreateHardwareStoreProfile(id);
  }

  @Patch(':id/hardware-store-profile')
  updateHardwareStoreProfile(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateHardwareStoreProfileDto,
  ) {
    return this.companiesService.updateHardwareStoreProfile(id, dto);
  }

  @Get(':id/supplier-profile')
  getSupplierProfile(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.getOrCreateSupplierProfile(id);
  }

  @Patch(':id/supplier-profile')
  updateSupplierProfile(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSupplierProfileDto,
  ) {
    return this.companiesService.updateSupplierProfile(id, dto);
  }

  @Post(':id/locations')
  addLocation(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyLocationDto,
  ) {
    return this.companiesService.addLocation(id, dto);
  }

  @Get(':id/locations')
  listLocations(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.listLocations(id);
  }

  @Post(':id/branches')
  addBranch(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyBranchDto,
  ) {
    return this.companiesService.addBranch(id, dto);
  }

  @Get(':id/branches')
  listBranches(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.listBranches(id);
  }

  @Patch(':id/branches/:branchId')
  updateBranch(
    @Param('branchId', ParseIntPipe) branchId: number,
    @Body() dto: UpdateCompanyBranchDto,
  ) {
    return this.companiesService.updateBranch(branchId, dto);
  }

  @Delete(':id/branches/:branchId')
  removeBranch(@Param('branchId', ParseIntPipe) branchId: number) {
    return this.companiesService.removeBranch(branchId);
  }

  @Get(':id/verification')
  getVerification(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.getVerification(id);
  }

  @Patch(':id/verification')
  setVerification(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateVerificationDto,
  ) {
    return this.companiesService.setVerification(id, dto);
  }

  @Post(':id/certifications')
  addCertification(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyCertificationDto,
  ) {
    return this.companiesService.addCertification(id, dto);
  }

  @Get(':id/certifications')
  listCertifications(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.listCertifications(id);
  }

  @Patch(':id/certifications/:certificationId')
  updateCertification(
    @Param('certificationId', ParseIntPipe) certificationId: number,
    @Body() dto: UpdateCompanyCertificationDto,
  ) {
    return this.companiesService.updateCertification(certificationId, dto);
  }

  @Delete(':id/certifications/:certificationId')
  removeCertification(
    @Param('certificationId', ParseIntPipe) certificationId: number,
  ) {
    return this.companiesService.removeCertification(certificationId);
  }

  @Post(':id/badges')
  addBadge(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyBadgeDto,
  ) {
    return this.companiesService.addBadge(id, dto);
  }

  @Get(':id/badges')
  listBadges(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.listBadges(id);
  }

  @Post(':id/coverage')
  addCoverage(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateCompanyCoverageDto,
  ) {
    return this.companiesService.addCoverage(id, dto);
  }

  @Get(':id/coverage')
  listCoverage(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.listCoverage(id);
  }
}
