import { IsEnum, IsOptional } from 'class-validator';
import { QuoteRequestStatus } from '../entities/quote-request.entity';

export class UpdateQuoteRequestDto {
  @IsOptional()
  @IsEnum(QuoteRequestStatus)
  status?: QuoteRequestStatus;
}
