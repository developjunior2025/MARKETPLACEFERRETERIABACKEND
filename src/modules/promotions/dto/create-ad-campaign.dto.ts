import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateAdCampaignDto {
  @IsInt()
  companyId: number;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  objective?: string;

  @IsOptional()
  @IsString()
  budget?: string;

  @IsDateString()
  startsAt: string;

  @IsDateString()
  endsAt: string;
}
