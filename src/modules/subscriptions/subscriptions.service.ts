import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubscriptionPlan } from './entities/subscription-plan.entity';
import {
  CompanySubscription,
  CompanySubscriptionStatus,
} from './entities/company-subscription.entity';
import { CreateSubscriptionPlanDto } from './dto/create-subscription-plan.dto';
import { UpdateSubscriptionPlanDto } from './dto/update-subscription-plan.dto';
import { CreateCompanySubscriptionDto } from './dto/create-company-subscription.dto';
import { UpdateCompanySubscriptionDto } from './dto/update-company-subscription.dto';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { Invoice } from './entities/invoice.entity';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(SubscriptionPlan)
    private readonly planRepository: Repository<SubscriptionPlan>,
    @InjectRepository(CompanySubscription)
    private readonly companySubscriptionRepository: Repository<CompanySubscription>,
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
  ) {}

  createPlan(dto: CreateSubscriptionPlanDto): Promise<SubscriptionPlan> {
    return this.planRepository.save(this.planRepository.create(dto));
  }

  findAllPlans(): Promise<SubscriptionPlan[]> {
    return this.planRepository.find();
  }

  async findPlan(id: number): Promise<SubscriptionPlan> {
    const plan = await this.planRepository.findOne({ where: { id } });
    if (!plan) {
      throw new NotFoundException(`Plan ${id} no encontrado`);
    }
    return plan;
  }

  async updatePlan(
    id: number,
    dto: UpdateSubscriptionPlanDto,
  ): Promise<SubscriptionPlan> {
    const plan = await this.findPlan(id);
    Object.assign(plan, dto);
    return this.planRepository.save(plan);
  }

  async subscribeCompany(
    dto: CreateCompanySubscriptionDto,
  ): Promise<CompanySubscription> {
    await this.findPlan(dto.planId);
    const subscription = this.companySubscriptionRepository.create({
      startedAt: new Date(),
      status: CompanySubscriptionStatus.ACTIVE,
      company: { id: dto.companyId },
      plan: { id: dto.planId },
    });
    return this.companySubscriptionRepository.save(subscription);
  }

  async getCurrentSubscription(
    companyId: number,
  ): Promise<CompanySubscription> {
    const subscription = await this.companySubscriptionRepository.findOne({
      where: { company: { id: companyId } },
      relations: { plan: true },
      order: { createdAt: 'DESC' },
    });
    if (!subscription) {
      throw new NotFoundException(
        `La empresa ${companyId} no tiene suscripción registrada`,
      );
    }
    return subscription;
  }

  async updateSubscription(
    id: number,
    dto: UpdateCompanySubscriptionDto,
  ): Promise<CompanySubscription> {
    const subscription = await this.companySubscriptionRepository.findOne({
      where: { id },
    });
    if (!subscription) {
      throw new NotFoundException(`Suscripción ${id} no encontrada`);
    }
    Object.assign(subscription, dto);
    if (dto.status === CompanySubscriptionStatus.CANCELLED) {
      subscription.cancelledAt = new Date();
    }
    return this.companySubscriptionRepository.save(subscription);
  }

  async addInvoice(companyId: number, dto: CreateInvoiceDto): Promise<Invoice> {
    const subscription = await this.getCurrentSubscription(companyId);
    const invoice = this.invoiceRepository.create({
      amount: dto.amount,
      dueAt: dto.dueAt ? new Date(dto.dueAt) : undefined,
      pdfUrl: dto.pdfUrl,
      issuedAt: new Date(),
      companySubscription: { id: subscription.id },
    });
    return this.invoiceRepository.save(invoice);
  }

  async listInvoices(companyId: number): Promise<Invoice[]> {
    const subscription = await this.getCurrentSubscription(companyId);
    return this.invoiceRepository.find({
      where: { companySubscription: { id: subscription.id } },
      order: { issuedAt: 'DESC' },
    });
  }

  listAllInvoices(): Promise<Invoice[]> {
    return this.invoiceRepository.find({
      relations: { companySubscription: { company: true, plan: true } },
      order: { issuedAt: 'DESC' },
    });
  }
}
