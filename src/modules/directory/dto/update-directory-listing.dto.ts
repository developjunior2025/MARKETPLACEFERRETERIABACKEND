import { PartialType, OmitType } from '@nestjs/mapped-types';
import { IsEnum, IsOptional } from 'class-validator';
import { CreateDirectoryListingDto } from './create-directory-listing.dto';
import { DirectoryListingStatus } from '../entities/directory-listing.entity';

export class UpdateDirectoryListingDto extends PartialType(
  OmitType(CreateDirectoryListingDto, ['companyId'] as const),
) {
  @IsOptional()
  @IsEnum(DirectoryListingStatus)
  status?: DirectoryListingStatus;
}
