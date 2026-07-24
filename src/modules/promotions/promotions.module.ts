import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromotionsService } from './promotions.service';
import { PromotionsController } from './promotions.controller';
import { Promotion } from './entities/promotion.entity';
import { AdCampaign } from './entities/ad-campaign.entity';
import { SponsoredProduct } from './entities/sponsored-product.entity';
import { Coupon } from './entities/coupon.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Promotion, AdCampaign, SponsoredProduct, Coupon]),
  ],
  controllers: [PromotionsController],
  providers: [PromotionsService],
  exports: [TypeOrmModule, PromotionsService],
})
export class PromotionsModule {}
