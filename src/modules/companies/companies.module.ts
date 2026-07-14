import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompaniesService } from './companies.service';
import { CompaniesController } from './companies.controller';
import { Company } from './entities/company.entity';
import { HardwareStoreProfile } from './entities/hardware-store-profile.entity';
import { SupplierProfile } from './entities/supplier-profile.entity';
import { CompanyLocation } from './entities/company-location.entity';
import { CompanyBranch } from './entities/company-branch.entity';
import { CompanyVerification } from './entities/company-verification.entity';
import { CompanyCertification } from './entities/company-certification.entity';
import { CompanyBadge } from './entities/company-badge.entity';
import { CompanyCoverage } from './entities/company-coverage.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Company,
      HardwareStoreProfile,
      SupplierProfile,
      CompanyLocation,
      CompanyBranch,
      CompanyVerification,
      CompanyCertification,
      CompanyBadge,
      CompanyCoverage,
    ]),
  ],
  controllers: [CompaniesController],
  providers: [CompaniesService],
  exports: [TypeOrmModule, CompaniesService],
})
export class CompaniesModule {}
