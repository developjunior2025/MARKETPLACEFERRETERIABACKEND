import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from './entities/company.entity';
import { User } from '../users/entities/user.entity';
import { HardwareStoreProfile } from './entities/hardware-store-profile.entity';
import { SupplierProfile } from './entities/supplier-profile.entity';
import { CompanyLocation } from './entities/company-location.entity';
import { CompanyBranch } from './entities/company-branch.entity';
import {
  CompanyVerification,
  VerificationStatus,
} from './entities/company-verification.entity';
import { CompanyCertification } from './entities/company-certification.entity';
import { CompanyBadge } from './entities/company-badge.entity';
import { CompanyCoverage } from './entities/company-coverage.entity';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CreateCompanyLocationDto } from './dto/create-company-location.dto';
import { CreateCompanyBranchDto } from './dto/create-company-branch.dto';
import { CreateCompanyCertificationDto } from './dto/create-company-certification.dto';
import { CreateCompanyBadgeDto } from './dto/create-company-badge.dto';
import { CreateCompanyCoverageDto } from './dto/create-company-coverage.dto';
import { UpdateVerificationDto } from './dto/update-verification.dto';
import { UpdateCompanyBranchDto } from './dto/update-company-branch.dto';
import { UpdateCompanyCertificationDto } from './dto/update-company-certification.dto';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,
    @InjectRepository(HardwareStoreProfile)
    private readonly hardwareStoreProfileRepository: Repository<HardwareStoreProfile>,
    @InjectRepository(SupplierProfile)
    private readonly supplierProfileRepository: Repository<SupplierProfile>,
    @InjectRepository(CompanyLocation)
    private readonly locationRepository: Repository<CompanyLocation>,
    @InjectRepository(CompanyBranch)
    private readonly branchRepository: Repository<CompanyBranch>,
    @InjectRepository(CompanyVerification)
    private readonly verificationRepository: Repository<CompanyVerification>,
    @InjectRepository(CompanyCertification)
    private readonly certificationRepository: Repository<CompanyCertification>,
    @InjectRepository(CompanyBadge)
    private readonly badgeRepository: Repository<CompanyBadge>,
    @InjectRepository(CompanyCoverage)
    private readonly coverageRepository: Repository<CompanyCoverage>,
  ) {}

  create(dto: CreateCompanyDto): Promise<Company> {
    const company = this.companyRepository.create({
      ...dto,
      owner: { id: dto.ownerUserId },
    });
    return this.companyRepository.save(company);
  }

  findAll(): Promise<Company[]> {
    return this.companyRepository.find();
  }

  async findOne(id: number): Promise<Company> {
    const company = await this.companyRepository.findOne({
      where: { id },
      relations: { owner: true },
    });
    if (!company) {
      throw new NotFoundException(`Empresa ${id} no encontrada`);
    }
    return company;
  }

  async update(id: number, dto: UpdateCompanyDto): Promise<Company> {
    const company = await this.findOne(id);
    Object.assign(company, dto);
    return this.companyRepository.save(company);
  }

  async remove(id: number): Promise<void> {
    const company = await this.findOne(id);
    await this.companyRepository.remove(company);
  }

  async getOrCreateHardwareStoreProfile(
    companyId: number,
  ): Promise<HardwareStoreProfile> {
    await this.findOne(companyId);
    let profile = await this.hardwareStoreProfileRepository.findOne({
      where: { company: { id: companyId } },
    });
    if (!profile) {
      profile = this.hardwareStoreProfileRepository.create({
        company: { id: companyId },
      });
      profile = await this.hardwareStoreProfileRepository.save(profile);
    }
    return profile;
  }

  async updateHardwareStoreProfile(
    companyId: number,
    partial: Partial<HardwareStoreProfile>,
  ): Promise<HardwareStoreProfile> {
    const profile = await this.getOrCreateHardwareStoreProfile(companyId);
    Object.assign(profile, partial);
    return this.hardwareStoreProfileRepository.save(profile);
  }

  async getOrCreateSupplierProfile(
    companyId: number,
  ): Promise<SupplierProfile> {
    await this.findOne(companyId);
    let profile = await this.supplierProfileRepository.findOne({
      where: { company: { id: companyId } },
    });
    if (!profile) {
      profile = this.supplierProfileRepository.create({
        company: { id: companyId },
      });
      profile = await this.supplierProfileRepository.save(profile);
    }
    return profile;
  }

  async updateSupplierProfile(
    companyId: number,
    partial: Partial<SupplierProfile>,
  ): Promise<SupplierProfile> {
    const profile = await this.getOrCreateSupplierProfile(companyId);
    Object.assign(profile, partial);
    return this.supplierProfileRepository.save(profile);
  }

  async addLocation(
    companyId: number,
    dto: CreateCompanyLocationDto,
  ): Promise<CompanyLocation> {
    await this.findOne(companyId);
    const location = this.locationRepository.create({
      ...dto,
      company: { id: companyId },
    });
    return this.locationRepository.save(location);
  }

  listLocations(companyId: number): Promise<CompanyLocation[]> {
    return this.locationRepository.find({
      where: { company: { id: companyId } },
    });
  }

  async addBranch(
    companyId: number,
    dto: CreateCompanyBranchDto,
  ): Promise<CompanyBranch> {
    await this.findOne(companyId);
    const branch = this.branchRepository.create({
      name: dto.name,
      phone: dto.phone,
      scheduleJson: dto.scheduleJson,
      company: { id: companyId },
      location: dto.locationId ? { id: dto.locationId } : undefined,
    });
    return this.branchRepository.save(branch);
  }

  listBranches(companyId: number): Promise<CompanyBranch[]> {
    return this.branchRepository.find({
      where: { company: { id: companyId } },
      relations: { location: true },
    });
  }

  async findBranch(branchId: number): Promise<CompanyBranch> {
    const branch = await this.branchRepository.findOne({
      where: { id: branchId },
      relations: { location: true },
    });
    if (!branch) {
      throw new NotFoundException(`Sucursal ${branchId} no encontrada`);
    }
    return branch;
  }

  async updateBranch(
    branchId: number,
    dto: UpdateCompanyBranchDto,
  ): Promise<CompanyBranch> {
    const branch = await this.findBranch(branchId);
    Object.assign(branch, {
      ...dto,
      location: dto.locationId ? { id: dto.locationId } : branch.location,
    });
    return this.branchRepository.save(branch);
  }

  async removeBranch(branchId: number): Promise<void> {
    const branch = await this.findBranch(branchId);
    await this.branchRepository.remove(branch);
  }

  async getVerification(companyId: number): Promise<CompanyVerification> {
    const verification = await this.verificationRepository.findOne({
      where: { company: { id: companyId } },
    });
    if (!verification) {
      throw new NotFoundException(
        `La empresa ${companyId} no tiene verificación registrada`,
      );
    }
    return verification;
  }

  async setVerification(
    companyId: number,
    dto: UpdateVerificationDto,
  ): Promise<CompanyVerification> {
    await this.findOne(companyId);
    let verification = await this.verificationRepository.findOne({
      where: { company: { id: companyId } },
    });
    if (!verification) {
      verification = this.verificationRepository.create({
        company: { id: companyId },
      });
    }
    verification.status = dto.status;
    if (dto.notes !== undefined) {
      verification.notes = dto.notes;
    }
    verification.verifiedAt =
      dto.status === VerificationStatus.VERIFIED
        ? new Date()
        : verification.verifiedAt;
    if (dto.verifiedByUserId) {
      verification.verifiedBy = { id: dto.verifiedByUserId } as User;
    }
    return this.verificationRepository.save(verification);
  }

  async addCertification(
    companyId: number,
    dto: CreateCompanyCertificationDto,
  ): Promise<CompanyCertification> {
    await this.findOne(companyId);
    const certification = this.certificationRepository.create({
      ...dto,
      company: { id: companyId },
    });
    return this.certificationRepository.save(certification);
  }

  listCertifications(companyId: number): Promise<CompanyCertification[]> {
    return this.certificationRepository.find({
      where: { company: { id: companyId } },
    });
  }

  async findCertification(certificationId: number): Promise<CompanyCertification> {
    const certification = await this.certificationRepository.findOne({
      where: { id: certificationId },
    });
    if (!certification) {
      throw new NotFoundException(`Certificación ${certificationId} no encontrada`);
    }
    return certification;
  }

  async updateCertification(
    certificationId: number,
    dto: UpdateCompanyCertificationDto,
  ): Promise<CompanyCertification> {
    const certification = await this.findCertification(certificationId);
    Object.assign(certification, dto);
    return this.certificationRepository.save(certification);
  }

  async removeCertification(certificationId: number): Promise<void> {
    const certification = await this.findCertification(certificationId);
    await this.certificationRepository.remove(certification);
  }

  async addBadge(
    companyId: number,
    dto: CreateCompanyBadgeDto,
  ): Promise<CompanyBadge> {
    await this.findOne(companyId);
    const badge = this.badgeRepository.create({
      badgeType: dto.badgeType,
      expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
      assignedAt: new Date(),
      company: { id: companyId },
    });
    return this.badgeRepository.save(badge);
  }

  listBadges(companyId: number): Promise<CompanyBadge[]> {
    return this.badgeRepository.find({ where: { company: { id: companyId } } });
  }

  async addCoverage(
    companyId: number,
    dto: CreateCompanyCoverageDto,
  ): Promise<CompanyCoverage> {
    await this.findOne(companyId);
    const coverage = this.coverageRepository.create({
      ...dto,
      company: { id: companyId },
    });
    return this.coverageRepository.save(coverage);
  }

  listCoverage(companyId: number): Promise<CompanyCoverage[]> {
    return this.coverageRepository.find({
      where: { company: { id: companyId } },
    });
  }
}
