import { IsEmail, IsInt, IsOptional, IsString } from 'class-validator';

export class CreateContactRequestDto {
  @IsOptional()
  @IsInt()
  userId?: number;

  @IsInt()
  companyId: number;

  @IsString()
  fullName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsString()
  message: string;

  @IsOptional()
  @IsString()
  source?: string;
}
