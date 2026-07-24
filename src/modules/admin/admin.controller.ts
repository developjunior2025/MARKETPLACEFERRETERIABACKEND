import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../../common/guards/admin.guard';
import { AdminService } from './admin.service';
import { CompanyType } from '../companies/entities/company.entity';

@Controller('admin')
@UseGuards(AdminGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard-summary')
  getDashboardSummary() {
    return this.adminService.getDashboardSummary();
  }

  @Get('locations-summary')
  getLocationsSummary() {
    return this.adminService.getLocationsSummary();
  }

  @Get('companies')
  listCompanies(
    @Query('companyType') companyType?: CompanyType,
    @Query('status') status?: string,
    @Query('search') search?: string,
  ) {
    return this.adminService.listCompanies({ companyType, status, search });
  }

  @Get('contractors')
  listContractors() {
    return this.adminService.listContractors();
  }

  @Get('reviews/pending')
  listPendingReviews() {
    return this.adminService.listPendingReviews();
  }

  @Get('ad-campaigns')
  listAdCampaigns() {
    return this.adminService.listAdCampaigns();
  }

  @Get('brands')
  listBrandsWithCounts() {
    return this.adminService.listBrandsWithCounts();
  }

  @Get('subscription-plans-summary')
  listSubscriptionPlansSummary() {
    return this.adminService.listSubscriptionPlansSummary();
  }
}
