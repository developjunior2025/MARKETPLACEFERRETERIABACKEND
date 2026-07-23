import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { CreateContractorPortfolioItemDto } from './dto/create-contractor-portfolio-item.dto';
import { CreateContractorServiceDto } from './dto/create-contractor-service.dto';
import { CreateContractorSpecialtyDto } from './dto/create-contractor-specialty.dto';
import { UpdateContractorPortfolioItemDto } from './dto/update-contractor-portfolio-item.dto';
import { UpdateContractorServiceDto } from './dto/update-contractor-service.dto';
import { UpdateContractorSpecialtyDto } from './dto/update-contractor-specialty.dto';
import { ContractorPortfolioItem } from './entities/contractor-portfolio-item.entity';
import { ContractorService } from './entities/contractor-service.entity';
import { ContractorSpecialty } from './entities/contractor-specialty.entity';

@Injectable()
export class ContractorsService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(ContractorSpecialty)
    private readonly specialtyRepository: Repository<ContractorSpecialty>,
    @InjectRepository(ContractorPortfolioItem)
    private readonly portfolioRepository: Repository<ContractorPortfolioItem>,
    @InjectRepository(ContractorService)
    private readonly serviceRepository: Repository<ContractorService>,
  ) {}

  async listSpecialties(contractorUserId: number) {
    await this.ensureUser(contractorUserId);
    return this.specialtyRepository.find({
      where: { contractor: { id: contractorUserId } },
      order: { createdAt: 'DESC' },
    });
  }

  async createSpecialty(contractorUserId: number, dto: CreateContractorSpecialtyDto) {
    await this.ensureUser(contractorUserId);
    return this.specialtyRepository.save(
      this.specialtyRepository.create({
        ...dto,
        contractor: { id: contractorUserId },
      }),
    );
  }

  async updateSpecialty(
    contractorUserId: number,
    specialtyId: number,
    dto: UpdateContractorSpecialtyDto,
  ) {
    const specialty = await this.specialtyRepository.findOne({
      where: { id: specialtyId, contractor: { id: contractorUserId } },
    });

    if (!specialty) {
      throw new NotFoundException(`Especialidad ${specialtyId} no encontrada`);
    }

    Object.assign(specialty, dto);
    return this.specialtyRepository.save(specialty);
  }

  async listPortfolio(contractorUserId: number) {
    await this.ensureUser(contractorUserId);
    return this.portfolioRepository.find({
      where: { contractor: { id: contractorUserId } },
      order: { featured: 'DESC', completedAt: 'DESC', createdAt: 'DESC' },
    });
  }

  async createPortfolioItem(contractorUserId: number, dto: CreateContractorPortfolioItemDto) {
    await this.ensureUser(contractorUserId);
    return this.portfolioRepository.save(
      this.portfolioRepository.create({
        ...dto,
        completedAt: dto.completedAt ? new Date(dto.completedAt) : undefined,
        contractor: { id: contractorUserId },
      }),
    );
  }

  async updatePortfolioItem(
    contractorUserId: number,
    portfolioItemId: number,
    dto: UpdateContractorPortfolioItemDto,
  ) {
    const item = await this.portfolioRepository.findOne({
      where: { id: portfolioItemId, contractor: { id: contractorUserId } },
    });

    if (!item) {
      throw new NotFoundException(`Proyecto ${portfolioItemId} no encontrado`);
    }

    Object.assign(item, {
      ...dto,
      completedAt: dto.completedAt ? new Date(dto.completedAt) : item.completedAt,
    });
    return this.portfolioRepository.save(item);
  }

  async listServices(contractorUserId: number) {
    await this.ensureUser(contractorUserId);
    return this.serviceRepository.find({
      where: { contractor: { id: contractorUserId } },
      order: { createdAt: 'DESC' },
    });
  }

  async createService(contractorUserId: number, dto: CreateContractorServiceDto) {
    await this.ensureUser(contractorUserId);
    return this.serviceRepository.save(
      this.serviceRepository.create({
        ...dto,
        contractor: { id: contractorUserId },
      }),
    );
  }

  async updateService(
    contractorUserId: number,
    serviceId: number,
    dto: UpdateContractorServiceDto,
  ) {
    const service = await this.serviceRepository.findOne({
      where: { id: serviceId, contractor: { id: contractorUserId } },
    });

    if (!service) {
      throw new NotFoundException(`Servicio ${serviceId} no encontrado`);
    }

    Object.assign(service, dto);
    return this.serviceRepository.save(service);
  }

  private async ensureUser(userId: number) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`Usuario ${userId} no encontrado`);
    }
    return user;
  }
}
