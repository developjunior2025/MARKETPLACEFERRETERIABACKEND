import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserType } from '../users/entities/user.entity';
import { Company, CompanyType } from '../companies/entities/company.entity';
import { CompanyVerification } from '../companies/entities/company-verification.entity';
import { CompanyBadge } from '../companies/entities/company-badge.entity';
import { CompanyLocation } from '../companies/entities/company-location.entity';
import { CompanySubscription } from '../subscriptions/entities/company-subscription.entity';
import { SubscriptionPlan } from '../subscriptions/entities/subscription-plan.entity';
import { ProductMaster } from '../products/entities/product-master.entity';
import { Review, ReviewStatus } from '../reviews/entities/review.entity';
import { ReputationScore } from '../reviews/entities/reputation-score.entity';
import { ReviewTargetType } from '../reviews/entities/review-target-type.enum';
import { QuoteRequest, QuoteRequestStatus } from '../quotes/entities/quote-request.entity';
import { SupportTicket, SupportTicketStatus } from '../support/entities/support-ticket.entity';
import { PlatformDocument, DocumentStatus } from '../documents/entities/platform-document.entity';
import { ContractorSpecialty } from '../contractors/entities/contractor-specialty.entity';
import { Brand } from '../brands/entities/brand.entity';
import { AdCampaign } from '../promotions/entities/ad-campaign.entity';
import { Order } from '../orders/entities/order.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,
    @InjectRepository(CompanyVerification)
    private readonly verificationRepository: Repository<CompanyVerification>,
    @InjectRepository(CompanyBadge)
    private readonly badgeRepository: Repository<CompanyBadge>,
    @InjectRepository(CompanyLocation)
    private readonly locationRepository: Repository<CompanyLocation>,
    @InjectRepository(CompanySubscription)
    private readonly subscriptionRepository: Repository<CompanySubscription>,
    @InjectRepository(SubscriptionPlan)
    private readonly planRepository: Repository<SubscriptionPlan>,
    @InjectRepository(ProductMaster)
    private readonly productRepository: Repository<ProductMaster>,
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    @InjectRepository(ReputationScore)
    private readonly reputationRepository: Repository<ReputationScore>,
    @InjectRepository(QuoteRequest)
    private readonly quoteRequestRepository: Repository<QuoteRequest>,
    @InjectRepository(SupportTicket)
    private readonly supportTicketRepository: Repository<SupportTicket>,
    @InjectRepository(PlatformDocument)
    private readonly documentRepository: Repository<PlatformDocument>,
    @InjectRepository(ContractorSpecialty)
    private readonly specialtyRepository: Repository<ContractorSpecialty>,
    @InjectRepository(Brand)
    private readonly brandRepository: Repository<Brand>,
    @InjectRepository(AdCampaign)
    private readonly adCampaignRepository: Repository<AdCampaign>,
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async getDashboardSummary() {
    const [
      totalUsers,
      totalConsumers,
      totalContractors,
      totalHardwareStores,
      totalSuppliers,
      totalCompanies,
      totalProducts,
      pendingReviews,
      pendingDocuments,
      openQuoteRequests,
      openSupportTickets,
      orders,
    ] = await Promise.all([
      this.userRepository.count(),
      this.userRepository.count({ where: { userType: UserType.CONSUMER } }),
      this.userRepository.count({ where: { userType: UserType.CONTRACTOR } }),
      this.userRepository.count({ where: { userType: UserType.HARDWARE_STORE } }),
      this.userRepository.count({ where: { userType: UserType.SUPPLIER } }),
      this.companyRepository.count(),
      this.productRepository.count(),
      this.reviewRepository.count({ where: { status: ReviewStatus.PENDING } }),
      this.documentRepository.count({ where: { status: DocumentStatus.PENDING } }),
      this.quoteRequestRepository.count({ where: { status: QuoteRequestStatus.OPEN } }),
      this.supportTicketRepository.count({ where: { status: SupportTicketStatus.OPEN } }),
      this.orderRepository.find(),
    ]);

    const totalRevenue = orders.reduce((sum, order) => sum + Number(order.totalAmount), 0);

    return {
      totalUsers,
      usersByType: {
        consumer: totalConsumers,
        contractor: totalContractors,
        hardwareStore: totalHardwareStores,
        supplier: totalSuppliers,
      },
      totalCompanies,
      totalProducts,
      pendingReviews,
      pendingDocuments,
      openQuoteRequests,
      openSupportTickets,
      totalOrders: orders.length,
      totalRevenue: totalRevenue.toFixed(2),
    };
  }

  async getLocationsSummary() {
    const locations = await this.locationRepository.find();
    const grouped = new Map<string, { city: string; state: string | null; country: string; count: number }>();

    for (const location of locations) {
      const key = `${location.city}|${location.state ?? ''}|${location.country}`;
      const current = grouped.get(key) ?? {
        city: location.city,
        state: location.state,
        country: location.country,
        count: 0,
      };
      current.count += 1;
      grouped.set(key, current);
    }

    return [...grouped.values()].sort((a, b) => b.count - a.count);
  }

  async listCompanies(filters: { companyType?: CompanyType; status?: string; search?: string }) {
    const query = this.companyRepository.createQueryBuilder('company');

    if (filters.companyType) {
      query.andWhere('company.company_type = :companyType', { companyType: filters.companyType });
    }
    if (filters.status) {
      query.andWhere('company.status = :status', { status: filters.status });
    }
    if (filters.search) {
      query.andWhere('company.name LIKE :search', { search: `%${filters.search}%` });
    }

    const companies = await query.orderBy('company.createdAt', 'DESC').getMany();

    return Promise.all(
      companies.map(async (company) => {
        const [verification, badges] = await Promise.all([
          this.verificationRepository.findOne({ where: { company: { id: company.id } } }),
          this.badgeRepository.find({ where: { company: { id: company.id } } }),
        ]);
        return { company, verification, badges };
      }),
    );
  }

  async listContractors() {
    const contractors = await this.userRepository.find({
      where: { userType: UserType.CONTRACTOR },
      order: { createdAt: 'DESC' },
    });

    return Promise.all(
      contractors.map(async (contractor) => {
        const [specialtyCount, reputation] = await Promise.all([
          this.specialtyRepository.count({ where: { contractor: { id: contractor.id } } }),
          this.reputationRepository.findOne({
            where: { targetType: ReviewTargetType.CONTRACTOR, targetId: contractor.id },
          }),
        ]);
        return { contractor, specialtyCount, reputation };
      }),
    );
  }

  listPendingReviews() {
    return this.reviewRepository.find({
      where: { status: ReviewStatus.PENDING },
      relations: { author: true },
      order: { createdAt: 'DESC' },
    });
  }

  listAdCampaigns() {
    return this.adCampaignRepository.find({
      relations: { company: true },
      order: { createdAt: 'DESC' },
    });
  }

  async listBrandsWithCounts() {
    const brands = await this.brandRepository.find();
    return Promise.all(
      brands.map(async (brand) => ({
        ...brand,
        productCount: await this.productRepository.count({ where: { brand: { id: brand.id } } }),
      })),
    );
  }

  async listSubscriptionPlansSummary() {
    const plans = await this.planRepository.find();
    return Promise.all(
      plans.map(async (plan) => ({
        ...plan,
        subscriberCount: await this.subscriptionRepository.count({ where: { plan: { id: plan.id } } }),
      })),
    );
  }
}
