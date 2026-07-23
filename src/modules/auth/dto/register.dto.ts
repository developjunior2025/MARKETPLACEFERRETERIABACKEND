import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { CompanyType } from '../../companies/entities/company.entity';
import { UserType } from '../../users/entities/user.entity';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  fullName: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsEnum(UserType)
  userType: UserType;

  @IsOptional()
  @IsString()
  companyName?: string;

  @IsOptional()
  @IsEnum(CompanyType)
  companyType?: CompanyType;
}
