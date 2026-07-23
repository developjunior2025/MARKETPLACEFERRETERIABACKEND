import { PartialType } from '@nestjs/mapped-types';
import { CreateContractorSpecialtyDto } from './create-contractor-specialty.dto';

export class UpdateContractorSpecialtyDto extends PartialType(
  CreateContractorSpecialtyDto,
) {}
