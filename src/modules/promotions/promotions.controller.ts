import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { PromotionsService } from './promotions.service';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';
import { CreateAdCampaignDto } from './dto/create-ad-campaign.dto';
import { UpdateAdCampaignDto } from './dto/update-ad-campaign.dto';
import { CreateSponsoredProductDto } from './dto/create-sponsored-product.dto';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';

@Controller()
export class PromotionsController {
  constructor(private readonly promotionsService: PromotionsService) {}

  @Post('promotions')
  createPromotion(@Body() dto: CreatePromotionDto) {
    return this.promotionsService.createPromotion(dto);
  }

  @Get('promotions')
  findPromotions(@Query('companyId') companyId?: string) {
    if (companyId) {
      return this.promotionsService.findPromotionsByCompany(
        parseInt(companyId, 10),
      );
    }
    return this.promotionsService.findActivePromotions();
  }

  @Get('promotions/:id')
  findPromotion(@Param('id', ParseIntPipe) id: number) {
    return this.promotionsService.findPromotion(id);
  }

  @Patch('promotions/:id')
  updatePromotion(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePromotionDto,
  ) {
    return this.promotionsService.updatePromotion(id, dto);
  }

  @Post('ad-campaigns')
  createAdCampaign(@Body() dto: CreateAdCampaignDto) {
    return this.promotionsService.createAdCampaign(dto);
  }

  @Get('companies/:companyId/ad-campaigns')
  findAdCampaigns(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.promotionsService.findAdCampaignsByCompany(companyId);
  }

  @Get('ad-campaigns/:id')
  findAdCampaign(@Param('id', ParseIntPipe) id: number) {
    return this.promotionsService.findAdCampaign(id);
  }

  @Patch('ad-campaigns/:id')
  updateAdCampaign(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAdCampaignDto,
  ) {
    return this.promotionsService.updateAdCampaign(id, dto);
  }

  @Post('ad-campaigns/:id/sponsored-products')
  addSponsoredProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateSponsoredProductDto,
  ) {
    return this.promotionsService.addSponsoredProduct(id, dto);
  }

  @Get('ad-campaigns/:id/sponsored-products')
  listSponsoredProducts(@Param('id', ParseIntPipe) id: number) {
    return this.promotionsService.listSponsoredProducts(id);
  }

  @Post('companies/:companyId/coupons')
  createCoupon(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Body() dto: CreateCouponDto,
  ) {
    return this.promotionsService.createCoupon(companyId, dto);
  }

  @Get('companies/:companyId/coupons')
  listCoupons(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.promotionsService.listCoupons(companyId);
  }

  @Patch('coupons/:id')
  updateCoupon(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCouponDto) {
    return this.promotionsService.updateCoupon(id, dto);
  }

  @Delete('coupons/:id')
  removeCoupon(@Param('id', ParseIntPipe) id: number) {
    return this.promotionsService.removeCoupon(id);
  }
}
