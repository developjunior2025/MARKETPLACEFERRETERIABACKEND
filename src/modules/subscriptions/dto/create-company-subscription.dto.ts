import { IsInt } from 'class-validator';

export class CreateCompanySubscriptionDto {
  @IsInt()
  companyId: number;

  @IsInt()
  planId: number;
}
