import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UpdateUserPrivacySettingDto } from './dto/update-user-privacy-setting.dto';
import { User } from './entities/user.entity';
import { UserProfile } from './entities/user-profile.entity';
import { UserPrivacySetting } from './entities/user-privacy-setting.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserProfile)
    private readonly userProfileRepository: Repository<UserProfile>,
    @InjectRepository(UserPrivacySetting)
    private readonly privacySettingRepository: Repository<UserPrivacySetting>,
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    const normalizedEmail = dto.email.toLowerCase().trim();

    const existing = await this.userRepository.findOne({
      where: { email: normalizedEmail },
    });
    if (existing) {
      throw new ConflictException('El correo ya está registrado');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = this.userRepository.create({
      email: normalizedEmail,
      passwordHash,
      fullName: dto.fullName,
      phone: dto.phone,
      userType: dto.userType,
    });
    const saved = await this.userRepository.save(user);

    const profile = this.userProfileRepository.create({ user: saved });
    await this.userProfileRepository.save(profile);

    return saved;
  }

  findAll(userType?: string): Promise<User[]> {
    return this.userRepository.find({
      where: userType ? { userType: userType as User['userType'] } : undefined,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`Usuario ${id} no encontrado`);
    }
    return user;
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, dto);
    return this.userRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
  }

  async getProfile(userId: number): Promise<UserProfile> {
    const profile = await this.userProfileRepository.findOne({
      where: { user: { id: userId } },
      relations: { user: true },
    });
    if (!profile) {
      throw new NotFoundException(`Perfil del usuario ${userId} no encontrado`);
    }
    return profile;
  }

  async updateProfile(
    userId: number,
    dto: UpdateUserProfileDto,
  ): Promise<UserProfile> {
    const profile = await this.getProfile(userId);
    Object.assign(profile, dto);
    return this.userProfileRepository.save(profile);
  }

  async changePassword(userId: number, dto: ChangePasswordDto): Promise<void> {
    const user = await this.findOne(userId);
    const currentMatches = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!currentMatches) {
      throw new ConflictException('La contraseña actual no es correcta');
    }

    user.passwordHash = await bcrypt.hash(dto.newPassword, 10);
    await this.userRepository.save(user);
  }

  async getOrCreatePrivacySettings(userId: number): Promise<UserPrivacySetting> {
    let settings = await this.privacySettingRepository.findOne({
      where: { user: { id: userId } },
    });
    if (!settings) {
      settings = await this.privacySettingRepository.save(
        this.privacySettingRepository.create({ user: { id: userId } }),
      );
    }
    return settings;
  }

  async updatePrivacySettings(
    userId: number,
    dto: UpdateUserPrivacySettingDto,
  ): Promise<UserPrivacySetting> {
    const settings = await this.getOrCreatePrivacySettings(userId);
    Object.assign(settings, dto);
    return this.privacySettingRepository.save(settings);
  }
}
