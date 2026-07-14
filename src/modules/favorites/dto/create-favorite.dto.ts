import { IsEnum, IsInt } from 'class-validator';
import { FavoriteTargetType } from '../entities/favorite.entity';

export class CreateFavoriteDto {
  @IsInt()
  userId: number;

  @IsEnum(FavoriteTargetType)
  targetType: FavoriteTargetType;

  @IsInt()
  targetId: number;
}
