import { IsEnum, IsOptional } from 'class-validator';
import { AdCampaignStatus } from '../entities/ad-campaign.entity';

export class UpdateAdCampaignDto {
  @IsOptional()
  @IsEnum(AdCampaignStatus)
  status?: AdCampaignStatus;
}
