import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { createHmac, timingSafeEqual } from 'crypto';
import { Repository } from 'typeorm';
import {
  Company,
  CompanyStatus,
  CompanyType,
} from '../companies/entities/company.entity';
import { UserProfile } from '../users/entities/user-profile.entity';
import { User, UserStatus, UserType } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

interface TokenPayload {
  sub: number;
  email: string;
  userType: UserType;
  iat: number;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserProfile)
    private readonly profileRepository: Repository<UserProfile>,
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const normalizedType = this.normalizeUserType(dto.userType, dto.companyType);
    const user = await this.usersService.create({
      email: dto.email,
      password: dto.password,
      fullName: dto.fullName,
      phone: dto.phone,
      userType: normalizedType,
    });

    if (dto.companyType) {
      await this.companyRepository.save(
        this.companyRepository.create({
          owner: { id: user.id },
          name: dto.companyName?.trim() || dto.fullName,
          companyType: dto.companyType,
          email: dto.email.toLowerCase().trim(),
          phone: dto.phone,
          status: CompanyStatus.DRAFT,
        }),
      );
    }

    const token = this.signToken({
      sub: user.id,
      email: user.email,
      userType: user.userType,
      iat: Date.now(),
    });

    await this.markLastLogin(user);
    return this.buildSession(user.id, token);
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email.toLowerCase().trim() },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (
      user.status === UserStatus.SUSPENDED ||
      user.status === UserStatus.INACTIVE
    ) {
      throw new UnauthorizedException('Tu cuenta no tiene acceso habilitado');
    }

    const token = this.signToken({
      sub: user.id,
      email: user.email,
      userType: user.userType,
      iat: Date.now(),
    });

    await this.markLastLogin(user);
    return this.buildSession(user.id, token);
  }

  async me(authorizationHeader?: string) {
    const token = this.extractBearerToken(authorizationHeader);
    const payload = this.verifyToken(token);
    return this.buildSession(payload.sub, token);
  }

  private async buildSession(userId: number, token: string) {
    const [user, profile, companies] = await Promise.all([
      this.userRepository.findOne({ where: { id: userId } }),
      this.profileRepository.findOne({
        where: { user: { id: userId } },
        relations: { user: true },
      }),
      this.companyRepository.find({
        where: { owner: { id: userId } },
      }),
    ]);

    if (!user || !profile) {
      throw new UnauthorizedException('La sesión no es válida');
    }

    const { passwordHash, ...safeUser } = user;
    profile.user = safeUser as User;

    return {
      token,
      user: safeUser,
      profile,
      companies,
      activeCompanyId: companies[0]?.id ?? null,
    };
  }

  private async markLastLogin(user: User) {
    user.lastLoginAt = new Date();
    await this.userRepository.save(user);
  }

  private normalizeUserType(userType: UserType, companyType?: CompanyType) {
    if (companyType === CompanyType.HARDWARE_STORE) {
      return UserType.HARDWARE_STORE;
    }

    if (companyType === CompanyType.SUPPLIER) {
      return UserType.SUPPLIER;
    }

    return userType;
  }

  private getSecret() {
    return this.configService.get<string>('AUTH_SECRET') ?? 'ferremarket-dev-secret';
  }

  private signToken(payload: TokenPayload) {
    const encodedPayload = this.toBase64Url(JSON.stringify(payload));
    const signature = this.createSignature(encodedPayload);
    return `${encodedPayload}.${signature}`;
  }

  private verifyToken(token: string): TokenPayload {
    const [encodedPayload, signature] = token.split('.');

    if (!encodedPayload || !signature) {
      throw new UnauthorizedException('Token inválido');
    }

    const expectedSignature = this.createSignature(encodedPayload);
    const signatureBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (
      signatureBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(signatureBuffer, expectedBuffer)
    ) {
      throw new UnauthorizedException('Token inválido');
    }

    try {
      return JSON.parse(this.fromBase64Url(encodedPayload)) as TokenPayload;
    } catch {
      throw new UnauthorizedException('Token inválido');
    }
  }

  private extractBearerToken(authorizationHeader?: string) {
    if (!authorizationHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Se requiere un token Bearer');
    }

    return authorizationHeader.slice(7).trim();
  }

  private createSignature(value: string) {
    return createHmac('sha256', this.getSecret())
      .update(value)
      .digest('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/g, '');
  }

  private toBase64Url(value: string) {
    return Buffer.from(value)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/g, '');
  }

  private fromBase64Url(value: string) {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const padding = normalized.length % 4;
    const padded = padding ? normalized.padEnd(normalized.length + (4 - padding), '=') : normalized;
    return Buffer.from(padded, 'base64').toString();
  }
}
