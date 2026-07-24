import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AdminGuard } from '../../common/guards/admin.guard';
import { ContentService } from './content.service';
import { CreateContentPostDto } from './dto/create-content-post.dto';
import { UpdateContentPostDto } from './dto/update-content-post.dto';
import { CreateBannerDto } from './dto/create-banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';

@Controller()
@UseGuards(AdminGuard)
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Post('admin/content-posts')
  createPost(@Body() dto: CreateContentPostDto) {
    return this.contentService.createPost(dto);
  }

  @Get('admin/content-posts')
  findAllPosts() {
    return this.contentService.findAllPosts();
  }

  @Patch('admin/content-posts/:id')
  updatePost(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateContentPostDto) {
    return this.contentService.updatePost(id, dto);
  }

  @Delete('admin/content-posts/:id')
  removePost(@Param('id', ParseIntPipe) id: number) {
    return this.contentService.removePost(id);
  }

  @Post('admin/banners')
  createBanner(@Body() dto: CreateBannerDto) {
    return this.contentService.createBanner(dto);
  }

  @Get('admin/banners')
  findAllBanners() {
    return this.contentService.findAllBanners();
  }

  @Patch('admin/banners/:id')
  updateBanner(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBannerDto) {
    return this.contentService.updateBanner(id, dto);
  }

  @Delete('admin/banners/:id')
  removeBanner(@Param('id', ParseIntPipe) id: number) {
    return this.contentService.removeBanner(id);
  }
}
