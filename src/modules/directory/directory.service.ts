import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DirectoryListing } from './entities/directory-listing.entity';
import { CreateDirectoryListingDto } from './dto/create-directory-listing.dto';
import { UpdateDirectoryListingDto } from './dto/update-directory-listing.dto';

@Injectable()
export class DirectoryService {
  constructor(
    @InjectRepository(DirectoryListing)
    private readonly listingRepository: Repository<DirectoryListing>,
  ) {}

  create(dto: CreateDirectoryListingDto): Promise<DirectoryListing> {
    const listing = this.listingRepository.create({
      headline: dto.headline,
      highlightDescription: dto.highlightDescription,
      isFeatured: dto.isFeatured,
      isSponsored: dto.isSponsored,
      company: { id: dto.companyId },
    });
    return this.listingRepository.save(listing);
  }

  findAll(): Promise<DirectoryListing[]> {
    return this.listingRepository.find({ relations: { company: true } });
  }

  async findByCompany(companyId: number): Promise<DirectoryListing> {
    const listing = await this.listingRepository.findOne({
      where: { company: { id: companyId } },
      relations: { company: true },
    });
    if (!listing) {
      throw new NotFoundException(
        `No hay ficha de directorio para la empresa ${companyId}`,
      );
    }
    return listing;
  }

  async findOne(id: number): Promise<DirectoryListing> {
    const listing = await this.listingRepository.findOne({
      where: { id },
      relations: { company: true },
    });
    if (!listing) {
      throw new NotFoundException(`Ficha de directorio ${id} no encontrada`);
    }
    return listing;
  }

  async update(
    id: number,
    dto: UpdateDirectoryListingDto,
  ): Promise<DirectoryListing> {
    const listing = await this.findOne(id);
    Object.assign(listing, dto);
    return this.listingRepository.save(listing);
  }

  async registerView(id: number): Promise<DirectoryListing> {
    const listing = await this.findOne(id);
    listing.viewsCount += 1;
    return this.listingRepository.save(listing);
  }
}
