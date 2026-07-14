import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DirectoryService } from './directory.service';
import { DirectoryController } from './directory.controller';
import { DirectoryListing } from './entities/directory-listing.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DirectoryListing])],
  controllers: [DirectoryController],
  providers: [DirectoryService],
  exports: [TypeOrmModule, DirectoryService],
})
export class DirectoryModule {}
