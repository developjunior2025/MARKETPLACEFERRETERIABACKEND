import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompareService } from './compare.service';
import { CompareController } from './compare.controller';
import { CompareSession } from './entities/compare-session.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CompareSession])],
  controllers: [CompareController],
  providers: [CompareService],
  exports: [TypeOrmModule, CompareService],
})
export class CompareModule {}
