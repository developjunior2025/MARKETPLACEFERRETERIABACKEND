import { IsDateString, IsInt } from 'class-validator';

export class CreateSponsoredProductDto {
  @IsInt()
  companyProductId: number;

  @IsDateString()
  startsAt: string;

  @IsDateString()
  endsAt: string;
}
