import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpsertNotificationPreferenceDto } from './dto/upsert-notification-preference.dto';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post()
  create(@Body() dto: CreateNotificationDto) {
    return this.notificationsService.create(dto);
  }

  @Get()
  findByUser(@Query('userId', ParseIntPipe) userId: number) {
    return this.notificationsService.findByUser(userId);
  }

  @Patch(':id/read')
  markAsRead(@Param('id', ParseIntPipe) id: number) {
    return this.notificationsService.markAsRead(id);
  }

  @Get('preferences')
  listPreferences(@Query('userId', ParseIntPipe) userId: number) {
    return this.notificationsService.listPreferences(userId);
  }

  @Patch('preferences')
  upsertPreference(@Body() dto: UpsertNotificationPreferenceDto) {
    return this.notificationsService.upsertPreference(dto);
  }
}
