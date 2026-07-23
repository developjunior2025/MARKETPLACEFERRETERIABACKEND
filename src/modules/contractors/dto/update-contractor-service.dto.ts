import { PartialType } from '@nestjs/mapped-types';
import { CreateContractorServiceDto } from './create-contractor-service.dto';

export class UpdateContractorServiceDto extends PartialType(
  CreateContractorServiceDto,
) {}
