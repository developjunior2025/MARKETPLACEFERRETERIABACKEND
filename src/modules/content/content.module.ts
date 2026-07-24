import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContentService } from './content.service';
import { ContentController } from './content.controller';
import { ContentPost } from './entities/content-post.entity';
import { Banner } from './entities/banner.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ContentPost, Banner])],
  controllers: [ContentController],
  providers: [ContentService],
  exports: [TypeOrmModule, ContentService],
})
export class ContentModule {}
