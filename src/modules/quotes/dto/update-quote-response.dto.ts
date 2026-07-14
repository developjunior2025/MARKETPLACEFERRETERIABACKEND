import { IsEnum, IsOptional, IsString } from 'class-validator';
import { QuoteResponseStatus } from '../entities/quote-response.entity';

export class UpdateQuoteResponseDto {
  @IsOptional()
  @IsString()
  message?: string;

  @IsOptional()
  @IsEnum(QuoteResponseStatus)
  status?: QuoteResponseStatus;
}
