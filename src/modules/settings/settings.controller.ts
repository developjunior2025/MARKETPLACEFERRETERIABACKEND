import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../../common/guards/admin.guard';
import { SettingsService } from './settings.service';
import { UpdatePlatformSettingDto } from './dto/update-platform-setting.dto';

@Controller('admin/platform-settings')
@UseGuards(AdminGuard)
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  get() {
    return this.settingsService.getOrCreate();
  }

  @Patch()
  update(@Body() dto: UpdatePlatformSettingDto) {
    return this.settingsService.update(dto);
  }
}
