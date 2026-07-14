import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { AvailabilityStatus } from '../entities/company-product-availability.entity';

export class CreateCompanyProductAvailabilityDto {
  @IsEnum(AvailabilityStatus)
  availabilityStatus: AvailabilityStatus;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsInt()
  updatedByUserId?: number;
}
