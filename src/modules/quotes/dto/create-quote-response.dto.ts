import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateQuoteResponseDto {
  @IsInt()
  companyId: number;

  @IsOptional()
  @IsString()
  message?: string;
}
