import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favorite, FavoriteTargetType } from './entities/favorite.entity';
import { CreateFavoriteDto } from './dto/create-favorite.dto';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(Favorite)
    private readonly favoriteRepository: Repository<Favorite>,
  ) {}

  create(dto: CreateFavoriteDto): Promise<Favorite> {
    const favorite = this.favoriteRepository.create({
      targetType: dto.targetType,
      targetId: dto.targetId,
      user: { id: dto.userId },
    });
    return this.favoriteRepository.save(favorite);
  }

  findByUser(userId: number, targetType?: FavoriteTargetType): Promise<Favorite[]> {
    return this.favoriteRepository.find({
      where: {
        user: { id: userId },
        ...(targetType ? { targetType } : {}),
      },
      order: { createdAt: 'DESC' },
    });
  }

  async remove(id: number): Promise<void> {
    const favorite = await this.favoriteRepository.findOne({
      where: { id },
    });
    if (!favorite) {
      throw new NotFoundException(`Favorito ${id} no encontrado`);
    }
    await this.favoriteRepository.remove(favorite);
  }
}
