import { IsArray } from 'class-validator';

export class UpdateCompareSessionDto {
  @IsArray()
  itemIdsJson: number[];
}
