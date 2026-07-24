import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/entities/base.entity';

@Entity('mkf_platform_setting')
export class PlatformSetting extends BaseEntity {
  @Column({ name: 'site_name', default: 'FerreMarket' })
  siteName: string;

  @Column({ nullable: true })
  tagline: string;

  @Column({ name: 'seo_description', type: 'text', nullable: true })
  seoDescription: string;

  @Column({ name: 'default_currency', default: 'COP' })
  defaultCurrency: string;

  @Column({ name: 'supported_languages_json', type: 'json', nullable: true })
  supportedLanguagesJson: string[];

  @Column({ default: 'America/Bogota' })
  timezone: string;

  @Column({ name: 'date_format', default: 'DD/MM/YYYY' })
  dateFormat: string;

  @Column({ name: 'require_two_factor_for_admins', default: false })
  requireTwoFactorForAdmins: boolean;

  @Column({ name: 'password_expiry_days', type: 'int', default: 0 })
  passwordExpiryDays: number;
}
