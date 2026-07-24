import { PartialType } from '@nestjs/mapped-types';
import { CreateCompanyCertificationDto } from './create-company-certification.dto';

export class UpdateCompanyCertificationDto extends PartialType(
  CreateCompanyCertificationDto,
) {}
