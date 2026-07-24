import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Promotion, PromotionStatus } from './entities/promotion.entity';
import { AdCampaign } from './entities/ad-campaign.entity';
import { SponsoredProduct } from './entities/sponsored-product.entity';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';
import { CreateAdCampaignDto } from './dto/create-ad-campaign.dto';
import { UpdateAdCampaignDto } from './dto/update-ad-campaign.dto';
import { CreateSponsoredProductDto } from './dto/create-sponsored-product.dto';
import { Coupon } from './entities/coupon.entity';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';

@Injectable()
export class PromotionsService {
  constructor(
    @InjectRepository(Promotion)
    private readonly promotionRepository: Repository<Promotion>,
    @InjectRepository(AdCampaign)
    private readonly adCampaignRepository: Repository<AdCampaign>,
    @InjectRepository(SponsoredProduct)
    private readonly sponsoredProductRepository: Repository<SponsoredProduct>,
    @InjectRepository(Coupon)
    private readonly couponRepository: Repository<Coupon>,
  ) {}

  createPromotion(dto: CreatePromotionDto): Promise<Promotion> {
    const promotion = this.promotionRepository.create({
      title: dto.title,
      description: dto.description,
      promotionType: dto.promotionType,
      startsAt: new Date(dto.startsAt),
      endsAt: new Date(dto.endsAt),
      company: { id: dto.companyId },
    });
    return this.promotionRepository.save(promotion);
  }

  findPromotionsByCompany(companyId: number): Promise<Promotion[]> {
    return this.promotionRepository.find({
      where: { company: { id: companyId } },
    });
  }

  findActivePromotions(): Promise<Promotion[]> {
    return this.promotionRepository.find({
      where: { status: PromotionStatus.ACTIVE },
      relations: { company: true },
    });
  }

  async findPromotion(id: number): Promise<Promotion> {
    const promotion = await this.promotionRepository.findOne({
      where: { id },
      relations: { company: true },
    });
    if (!promotion) {
      throw new NotFoundException(`Promoción ${id} no encontrada`);
    }
    return promotion;
  }

  async updatePromotion(
    id: number,
    dto: UpdatePromotionDto,
  ): Promise<Promotion> {
    const promotion = await this.findPromotion(id);
    Object.assign(promotion, dto);
    return this.promotionRepository.save(promotion);
  }

  createAdCampaign(dto: CreateAdCampaignDto): Promise<AdCampaign> {
    const campaign = this.adCampaignRepository.create({
      name: dto.name,
      objective: dto.objective,
      budget: dto.budget,
      startsAt: new Date(dto.startsAt),
      endsAt: new Date(dto.endsAt),
      company: { id: dto.companyId },
    });
    return this.adCampaignRepository.save(campaign);
  }

  findAdCampaignsByCompany(companyId: number): Promise<AdCampaign[]> {
    return this.adCampaignRepository.find({
      where: { company: { id: companyId } },
    });
  }

  async findAdCampaign(id: number): Promise<AdCampaign> {
    const campaign = await this.adCampaignRepository.findOne({
      where: { id },
    });
    if (!campaign) {
      throw new NotFoundException(`Campaña publicitaria ${id} no encontrada`);
    }
    return campaign;
  }

  async updateAdCampaign(
    id: number,
    dto: UpdateAdCampaignDto,
  ): Promise<AdCampaign> {
    const campaign = await this.findAdCampaign(id);
    Object.assign(campaign, dto);
    return this.adCampaignRepository.save(campaign);
  }

  async addSponsoredProduct(
    adCampaignId: number,
    dto: CreateSponsoredProductDto,
  ): Promise<SponsoredProduct> {
    await this.findAdCampaign(adCampaignId);
    const sponsoredProduct = this.sponsoredProductRepository.create({
      startsAt: new Date(dto.startsAt),
      endsAt: new Date(dto.endsAt),
      adCampaign: { id: adCampaignId },
      companyProduct: { id: dto.companyProductId },
    });
    return this.sponsoredProductRepository.save(sponsoredProduct);
  }

  listSponsoredProducts(adCampaignId: number): Promise<SponsoredProduct[]> {
    return this.sponsoredProductRepository.find({
      where: { adCampaign: { id: adCampaignId } },
      relations: { companyProduct: true },
    });
  }

  createCoupon(companyId: number, dto: CreateCouponDto): Promise<Coupon> {
    const coupon = this.couponRepository.create({
      ...dto,
      validFrom: dto.validFrom ? new Date(dto.validFrom) : undefined,
      validTo: dto.validTo ? new Date(dto.validTo) : undefined,
      company: { id: companyId },
    });
    return this.couponRepository.save(coupon);
  }

  listCoupons(companyId: number): Promise<Coupon[]> {
    return this.couponRepository.find({
      where: { company: { id: companyId } },
      order: { createdAt: 'DESC' },
    });
  }

  async findCoupon(id: number): Promise<Coupon> {
    const coupon = await this.couponRepository.findOne({ where: { id } });
    if (!coupon) {
      throw new NotFoundException(`Cupón ${id} no encontrado`);
    }
    return coupon;
  }

  async updateCoupon(id: number, dto: UpdateCouponDto): Promise<Coupon> {
    const coupon = await this.findCoupon(id);
    Object.assign(coupon, {
      ...dto,
      validFrom: dto.validFrom ? new Date(dto.validFrom) : coupon.validFrom,
      validTo: dto.validTo ? new Date(dto.validTo) : coupon.validTo,
    });
    return this.couponRepository.save(coupon);
  }

  async removeCoupon(id: number): Promise<void> {
    const coupon = await this.findCoupon(id);
    await this.couponRepository.remove(coupon);
  }
}
