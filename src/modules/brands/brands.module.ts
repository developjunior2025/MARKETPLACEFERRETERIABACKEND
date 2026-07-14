import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BrandsService } from './brands.service';
import { BrandsController } from './brands.controller';
import { Brand } from './entities/brand.entity';
import { BrandProfile } from './entities/brand-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Brand, BrandProfile])],
  controllers: [BrandsController],
  providers: [BrandsService],
  exports: [TypeOrmModule, BrandsService],
})
export class BrandsModule {}
