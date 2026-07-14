import { IsDateString, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateQuoteRequestDto {
  @IsInt()
  requesterUserId: number;

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  deliveryCity?: string;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
