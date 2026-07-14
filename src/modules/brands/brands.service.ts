import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Brand } from './entities/brand.entity';
import { BrandProfile } from './entities/brand-profile.entity';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { UpdateBrandProfileDto } from './dto/update-brand-profile.dto';

@Injectable()
export class BrandsService {
  constructor(
    @InjectRepository(Brand)
    private readonly brandRepository: Repository<Brand>,
    @InjectRepository(BrandProfile)
    private readonly brandProfileRepository: Repository<BrandProfile>,
  ) {}

  create(dto: CreateBrandDto): Promise<Brand> {
    const brand = this.brandRepository.create(dto);
    return this.brandRepository.save(brand);
  }

  findAll(): Promise<Brand[]> {
    return this.brandRepository.find();
  }

  async findOne(id: number): Promise<Brand> {
    const brand = await this.brandRepository.findOne({ where: { id } });
    if (!brand) {
      throw new NotFoundException(`Marca ${id} no encontrada`);
    }
    return brand;
  }

  async update(id: number, dto: UpdateBrandDto): Promise<Brand> {
    const brand = await this.findOne(id);
    Object.assign(brand, dto);
    return this.brandRepository.save(brand);
  }

  async remove(id: number): Promise<void> {
    const brand = await this.findOne(id);
    await this.brandRepository.remove(brand);
  }

  async getOrCreateProfile(brandId: number): Promise<BrandProfile> {
    await this.findOne(brandId);
    let profile = await this.brandProfileRepository.findOne({
      where: { brand: { id: brandId } },
    });
    if (!profile) {
      profile = this.brandProfileRepository.create({
        brand: { id: brandId },
      });
      profile = await this.brandProfileRepository.save(profile);
    }
    return profile;
  }

  async updateProfile(
    brandId: number,
    dto: UpdateBrandProfileDto,
  ): Promise<BrandProfile> {
    const profile = await this.getOrCreateProfile(brandId);
    Object.assign(profile, dto);
    return this.brandProfileRepository.save(profile);
  }
}
