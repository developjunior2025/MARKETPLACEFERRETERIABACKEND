import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { UserType } from '../../modules/users/entities/user.entity';
import {
  extractBearerToken,
  verifyToken,
  type TokenPayload,
} from '../../modules/auth/token.util';

export interface RequestWithActor extends Request {
  actor?: TokenPayload;
}

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithActor>();
    const token = extractBearerToken(request.headers.authorization);
    const secret = this.configService.get<string>('AUTH_SECRET') ?? 'ferremarket-dev-secret';
    const payload = verifyToken(token, secret);

    if (payload.userType !== UserType.ADMIN) {
      throw new ForbiddenException('Se requiere un usuario administrador');
    }

    request.actor = payload;
    return true;
  }
}
