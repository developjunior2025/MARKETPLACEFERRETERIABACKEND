import { IsDateString, IsOptional, IsString } from 'class-validator';

export class CreateInvoiceDto {
  @IsString()
  amount: string;

  @IsOptional()
  @IsDateString()
  dueAt?: string;

  @IsOptional()
  @IsString()
  pdfUrl?: string;
}
