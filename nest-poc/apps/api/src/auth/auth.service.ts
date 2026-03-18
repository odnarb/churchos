import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcryptjs';
import { randomUUID } from 'crypto';
import type { StringValue } from 'ms';
import { UsersService } from '../users/users.service';
import { MembershipsService } from '../memberships/memberships.service';
import type { LoginDto } from './dto/login.dto';
import type { AuthPayload, AuthTokens, RefreshPayload } from './auth.types';
import type { SafeUser } from '../users/users.types';
import { AuthSessionRepository } from './auth-session.repository';

type LoginResponse = {
  tokens: AuthTokens;
  user: SafeUser;
};

type RefreshResponse = {
  tokens: AuthTokens;
  user: SafeUser;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly membershipsService: MembershipsService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly authSessionRepository: AuthSessionRepository,
  ) {}

  async login(dto: LoginDto): Promise<LoginResponse> {
    const user = this.usersService.findByEmail(dto.email);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await compare(dto.password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload: AuthPayload = {
      sub: user.id,
      email: user.email,
      tokenType: 'access',
    };

    const tokens = this.issueTokenPair(payload);

    return {
      tokens,
      user: this.usersService.toSafeUser(user),
    };
  }

  refresh(refreshToken: string): RefreshResponse {
    const payload = this.verifyRefreshToken(refreshToken);
    const currentSession = this.authSessionRepository.findById(payload.sessionId);

    if (!currentSession || currentSession.userId !== payload.sub || !this.authSessionRepository.isActive(currentSession)) {
      throw new UnauthorizedException('Refresh session is invalid or expired');
    }

    const user = this.usersService.findById(payload.sub);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    this.authSessionRepository.revokeById(currentSession.id);

    const nextPayload: AuthPayload = {
      sub: user.id,
      email: user.email,
      tokenType: 'access',
    };

    return {
      tokens: this.issueTokenPair(nextPayload),
      user: this.usersService.toSafeUser(user),
    };
  }

  logout(refreshToken: string): { ok: true } {
    try {
      const payload = this.verifyRefreshToken(refreshToken);
      this.authSessionRepository.revokeById(payload.sessionId);
    } catch {
      // Keep logout idempotent: invalid token still yields success.
    }

    return { ok: true };
  }

  setCurrentChurch(userId: string, churchId: string): SafeUser {
    const user = this.usersService.findById(userId);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    if (!this.membershipsService.hasActiveMembership(userId, churchId)) {
      throw new ForbiddenException('User does not have active membership for this church');
    }

    const updatedUser = this.usersService.updatePreferredChurchId(userId, churchId);

    if (!updatedUser) {
      throw new UnauthorizedException('User not found or inactive');
    }

    return this.usersService.toSafeUser(updatedUser);
  }

  private issueTokenPair(payload: AuthPayload): AuthTokens {
    const sessionId = randomUUID();
    const refreshExpiresAt = this.getRefreshExpiryDate();
    const accessExpiresIn = this.configService.get<string>('JWT_EXPIRES_IN', '15m') as StringValue;
    const refreshExpiresIn = this.configService.get<string>('JWT_REFRESH_EXPIRES_IN', '7d') as StringValue;

    this.authSessionRepository.save({
      id: sessionId,
      userId: payload.sub,
      createdAt: new Date().toISOString(),
      expiresAt: refreshExpiresAt,
    });

    const refreshPayload: RefreshPayload = {
      sub: payload.sub,
      sessionId,
      tokenType: 'refresh',
    };

    return {
      accessToken: this.jwtService.sign(payload, {
        secret: this.configService.get<string>('JWT_SECRET', 'churchos-dev-secret'),
        expiresIn: accessExpiresIn,
      }),
      refreshToken: this.jwtService.sign(refreshPayload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET', 'churchos-dev-refresh-secret'),
        expiresIn: refreshExpiresIn,
      }),
    };
  }

  private verifyRefreshToken(refreshToken: string): RefreshPayload {
    try {
      const payload = this.jwtService.verify<RefreshPayload>(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET', 'churchos-dev-refresh-secret'),
      });

      if (payload.tokenType !== 'refresh') {
        throw new UnauthorizedException('Invalid token type');
      }

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private getRefreshExpiryDate(): string {
    const fallbackMs = 7 * 24 * 60 * 60 * 1000;
    return new Date(Date.now() + fallbackMs).toISOString();
  }
}
