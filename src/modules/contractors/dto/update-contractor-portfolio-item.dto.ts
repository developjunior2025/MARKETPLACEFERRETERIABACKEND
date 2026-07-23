import { PartialType } from '@nestjs/mapped-types';
import { CreateContractorPortfolioItemDto } from './create-contractor-portfolio-item.dto';

export class UpdateContractorPortfolioItemDto extends PartialType(
  CreateContractorPortfolioItemDto,
) {}
