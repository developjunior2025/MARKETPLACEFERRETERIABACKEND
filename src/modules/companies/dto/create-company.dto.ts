import { IsEmail, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { CompanyType } from '../entities/company.entity';

export class CreateCompanyDto {
  @IsInt()
  ownerUserId: number;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  legalName?: string;

  @IsOptional()
  @IsString()
  taxId?: string;

  @IsEnum(CompanyType)
  companyType: CompanyType;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  whatsapp?: string;

  @IsOptional()
  @IsString()
  website?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  logoUrl?: string;
}
