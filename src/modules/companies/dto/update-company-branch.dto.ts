import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsOptional } from 'class-validator';
import { CreateCompanyBranchDto } from './create-company-branch.dto';
import { CompanyBranchStatus } from '../entities/company-branch.entity';

export class UpdateCompanyBranchDto extends PartialType(CreateCompanyBranchDto) {
  @IsOptional()
  @IsEnum(CompanyBranchStatus)
  status?: CompanyBranchStatus;
}
