import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { User } from '../users/entities/user.entity';
import { Company } from '../companies/entities/company.entity';
import { CompanyVerification } from '../companies/entities/company-verification.entity';
import { CompanyBadge } from '../companies/entities/company-badge.entity';
import { CompanyLocation } from '../companies/entities/company-location.entity';
import { CompanySubscription } from '../subscriptions/entities/company-subscription.entity';
import { SubscriptionPlan } from '../subscriptions/entities/subscription-plan.entity';
import { ProductMaster } from '../products/entities/product-master.entity';
import { Review } from '../reviews/entities/review.entity';
import { ReputationScore } from '../reviews/entities/reputation-score.entity';
import { QuoteRequest } from '../quotes/entities/quote-request.entity';
import { SupportTicket } from '../support/entities/support-ticket.entity';
import { PlatformDocument } from '../documents/entities/platform-document.entity';
import { ContractorSpecialty } from '../contractors/entities/contractor-specialty.entity';
import { Brand } from '../brands/entities/brand.entity';
import { AdCampaign } from '../promotions/entities/ad-campaign.entity';
import { Order } from '../orders/entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Company,
      CompanyVerification,
      CompanyBadge,
      CompanyLocation,
      CompanySubscription,
      SubscriptionPlan,
      ProductMaster,
      Review,
      ReputationScore,
      QuoteRequest,
      SupportTicket,
      PlatformDocument,
      ContractorSpecialty,
      Brand,
      AdCampaign,
      Order,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [TypeOrmModule, AdminService],
})
export class AdminModule {}
