import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';
import { AdCampaign } from './ad-campaign.entity';
import { CompanyProduct } from '../../products/entities/company-product.entity';

@Entity('mkf_sponsored_product')
export class SponsoredProduct extends BaseEntity {
  @ManyToOne(() => AdCampaign, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ad_campaign_id' })
  adCampaign: AdCampaign;

  @ManyToOne(() => CompanyProduct, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_product_id' })
  companyProduct: CompanyProduct;

  @Column({ name: 'starts_at', type: 'timestamp' })
  startsAt: Date;

  @Column({ name: 'ends_at', type: 'timestamp' })
  endsAt: Date;

  @Column({ default: 0 })
  impressions: number;

  @Column({ default: 0 })
  clicks: number;
}
