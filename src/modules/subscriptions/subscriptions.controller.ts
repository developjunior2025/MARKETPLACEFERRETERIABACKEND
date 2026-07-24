import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionPlanDto } from './dto/create-subscription-plan.dto';
import { UpdateSubscriptionPlanDto } from './dto/update-subscription-plan.dto';
import { CreateCompanySubscriptionDto } from './dto/create-company-subscription.dto';
import { UpdateCompanySubscriptionDto } from './dto/update-company-subscription.dto';
import { CreateInvoiceDto } from './dto/create-invoice.dto';

@Controller()
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post('subscription-plans')
  createPlan(@Body() dto: CreateSubscriptionPlanDto) {
    return this.subscriptionsService.createPlan(dto);
  }

  @Get('subscription-plans')
  findAllPlans() {
    return this.subscriptionsService.findAllPlans();
  }

  @Get('subscription-plans/:id')
  findPlan(@Param('id', ParseIntPipe) id: number) {
    return this.subscriptionsService.findPlan(id);
  }

  @Patch('subscription-plans/:id')
  updatePlan(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSubscriptionPlanDto,
  ) {
    return this.subscriptionsService.updatePlan(id, dto);
  }

  @Post('company-subscriptions')
  subscribeCompany(@Body() dto: CreateCompanySubscriptionDto) {
    return this.subscriptionsService.subscribeCompany(dto);
  }

  @Get('companies/:companyId/subscription')
  getCurrentSubscription(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.subscriptionsService.getCurrentSubscription(companyId);
  }

  @Patch('company-subscriptions/:id')
  updateSubscription(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCompanySubscriptionDto,
  ) {
    return this.subscriptionsService.updateSubscription(id, dto);
  }

  @Post('companies/:companyId/invoices')
  addInvoice(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Body() dto: CreateInvoiceDto,
  ) {
    return this.subscriptionsService.addInvoice(companyId, dto);
  }

  @Get('companies/:companyId/invoices')
  listInvoices(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.subscriptionsService.listInvoices(companyId);
  }

  @Get('invoices')
  listAllInvoices() {
    return this.subscriptionsService.listAllInvoices();
  }
}
