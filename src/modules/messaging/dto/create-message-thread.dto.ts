import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateMessageThreadDto {
  @IsOptional()
  @IsString()
  subject?: string;

  @IsOptional()
  @IsInt()
  relatedQuoteRequestId?: number;

  @IsOptional()
  @IsInt()
  relatedContactRequestId?: number;
}
