import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContentPost, ContentPostStatus } from './entities/content-post.entity';
import { Banner } from './entities/banner.entity';
import { CreateContentPostDto } from './dto/create-content-post.dto';
import { UpdateContentPostDto } from './dto/update-content-post.dto';
import { CreateBannerDto } from './dto/create-banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';

@Injectable()
export class ContentService {
  constructor(
    @InjectRepository(ContentPost)
    private readonly postRepository: Repository<ContentPost>,
    @InjectRepository(Banner)
    private readonly bannerRepository: Repository<Banner>,
  ) {}

  createPost(dto: CreateContentPostDto): Promise<ContentPost> {
    return this.postRepository.save(this.postRepository.create(dto));
  }

  findAllPosts(): Promise<ContentPost[]> {
    return this.postRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findPost(id: number): Promise<ContentPost> {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException(`Publicación ${id} no encontrada`);
    }
    return post;
  }

  async updatePost(id: number, dto: UpdateContentPostDto): Promise<ContentPost> {
    const post = await this.findPost(id);
    Object.assign(post, dto);
    if (dto.status === ContentPostStatus.PUBLISHED && !post.publishedAt) {
      post.publishedAt = new Date();
    }
    return this.postRepository.save(post);
  }

  async removePost(id: number): Promise<void> {
    const post = await this.findPost(id);
    await this.postRepository.remove(post);
  }

  createBanner(dto: CreateBannerDto): Promise<Banner> {
    const banner = this.bannerRepository.create({
      ...dto,
      startsAt: dto.startsAt ? new Date(dto.startsAt) : undefined,
      endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined,
    });
    return this.bannerRepository.save(banner);
  }

  findAllBanners(): Promise<Banner[]> {
    return this.bannerRepository.find({ order: { position: 'ASC' } });
  }

  async findBanner(id: number): Promise<Banner> {
    const banner = await this.bannerRepository.findOne({ where: { id } });
    if (!banner) {
      throw new NotFoundException(`Banner ${id} no encontrado`);
    }
    return banner;
  }

  async updateBanner(id: number, dto: UpdateBannerDto): Promise<Banner> {
    const banner = await this.findBanner(id);
    Object.assign(banner, {
      ...dto,
      startsAt: dto.startsAt ? new Date(dto.startsAt) : banner.startsAt,
      endsAt: dto.endsAt ? new Date(dto.endsAt) : banner.endsAt,
    });
    return this.bannerRepository.save(banner);
  }

  async removeBanner(id: number): Promise<void> {
    const banner = await this.findBanner(id);
    await this.bannerRepository.remove(banner);
  }
}
