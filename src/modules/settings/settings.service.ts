import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlatformSetting } from './entities/platform-setting.entity';
import { UpdatePlatformSettingDto } from './dto/update-platform-setting.dto';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(PlatformSetting)
    private readonly settingRepository: Repository<PlatformSetting>,
  ) {}

  async getOrCreate(): Promise<PlatformSetting> {
    const existing = await this.settingRepository.find({ take: 1 });
    if (existing[0]) {
      return existing[0];
    }
    return this.settingRepository.save(this.settingRepository.create({}));
  }

  async update(dto: UpdatePlatformSettingDto): Promise<PlatformSetting> {
    const settings = await this.getOrCreate();
    Object.assign(settings, dto);
    return this.settingRepository.save(settings);
  }
}
