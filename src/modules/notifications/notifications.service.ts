import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Notification,
  NotificationStatus,
} from './entities/notification.entity';
import { NotificationPreference } from './entities/notification-preference.entity';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpsertNotificationPreferenceDto } from './dto/upsert-notification-preference.dto';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
    @InjectRepository(NotificationPreference)
    private readonly preferenceRepository: Repository<NotificationPreference>,
  ) {}

  create(dto: CreateNotificationDto): Promise<Notification> {
    const notification = this.notificationRepository.create({
      type: dto.type,
      title: dto.title,
      body: dto.body,
      channel: dto.channel,
      user: { id: dto.userId },
    });
    return this.notificationRepository.save(notification);
  }

  findByUser(userId: number): Promise<Notification[]> {
    return this.notificationRepository.find({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
    });
  }

  async markAsRead(id: number): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id },
    });
    if (!notification) {
      throw new NotFoundException(`Notificación ${id} no encontrada`);
    }
    notification.status = NotificationStatus.READ;
    notification.readAt = new Date();
    return this.notificationRepository.save(notification);
  }

  listPreferences(userId: number): Promise<NotificationPreference[]> {
    return this.preferenceRepository.find({ where: { user: { id: userId } } });
  }

  async upsertPreference(
    dto: UpsertNotificationPreferenceDto,
  ): Promise<NotificationPreference> {
    let preference = await this.preferenceRepository.findOne({
      where: { user: { id: dto.userId }, type: dto.type, channel: dto.channel },
    });
    if (!preference) {
      preference = this.preferenceRepository.create({
        user: { id: dto.userId },
        type: dto.type,
        channel: dto.channel,
      });
    }
    preference.enabled = dto.enabled;
    return this.preferenceRepository.save(preference);
  }
}
