import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { ContractorsController } from './contractors.controller';
import { ContractorsService } from './contractors.service';
import { ContractorPortfolioItem } from './entities/contractor-portfolio-item.entity';
import { ContractorService } from './entities/contractor-service.entity';
import { ContractorSpecialty } from './entities/contractor-specialty.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      ContractorSpecialty,
      ContractorPortfolioItem,
      ContractorService,
    ]),
  ],
  controllers: [ContractorsController],
  providers: [ContractorsService],
  exports: [TypeOrmModule, ContractorsService],
})
export class ContractorsModule {}
