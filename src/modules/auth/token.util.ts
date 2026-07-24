import { createHmac, timingSafeEqual } from 'crypto';
import { UnauthorizedException } from '@nestjs/common';
import { UserType } from '../users/entities/user.entity';

export interface TokenPayload {
  sub: number;
  email: string;
  userType: UserType;
  iat: number;
}

export function signToken(payload: TokenPayload, secret: string): string {
  const encodedPayload = toBase64Url(JSON.stringify(payload));
  const signature = createSignature(encodedPayload, secret);
  return `${encodedPayload}.${signature}`;
}

export function verifyToken(token: string, secret: string): TokenPayload {
  const [encodedPayload, signature] = token.split('.');

  if (!encodedPayload || !signature) {
    throw new UnauthorizedException('Token inválido');
  }

  const expectedSignature = createSignature(encodedPayload, secret);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);

  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    throw new UnauthorizedException('Token inválido');
  }

  try {
    return JSON.parse(fromBase64Url(encodedPayload)) as TokenPayload;
  } catch {
    throw new UnauthorizedException('Token inválido');
  }
}

export function extractBearerToken(authorizationHeader?: string): string {
  if (!authorizationHeader?.startsWith('Bearer ')) {
    throw new UnauthorizedException('Se requiere un token Bearer');
  }

  return authorizationHeader.slice(7).trim();
}

function createSignature(value: string, secret: string) {
  return createHmac('sha256', secret)
    .update(value)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function toBase64Url(value: string) {
  return Buffer.from(value)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(value: string) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padding = normalized.length % 4;
  const padded = padding ? normalized.padEnd(normalized.length + (4 - padding), '=') : normalized;
  return Buffer.from(padded, 'base64').toString();
}
