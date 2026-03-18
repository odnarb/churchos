import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthSessionRepository } from './auth-session.repository';
import { ChurchesService } from '../churches/churches.service';
import { ChurchesRepository } from '../churches/churches.repository';
import { MembershipsService } from '../memberships/memberships.service';
import { MembershipsRepository } from '../memberships/memberships.repository';
import { UsersService } from '../users/users.service';
import { UsersRepository } from '../users/users.repository';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    const churchesService = new ChurchesService(new ChurchesRepository());
    const membershipsService = new MembershipsService(new MembershipsRepository(), churchesService);
    const usersService = new UsersService(new UsersRepository(), membershipsService);
    const configService = new ConfigService({
      JWT_SECRET: 'test-secret',
      JWT_EXPIRES_IN: '15m',
      JWT_REFRESH_SECRET: 'test-refresh-secret',
      JWT_REFRESH_EXPIRES_IN: '7d',
    });
    const jwtService = new JwtService({
      secret: 'test-secret',
      signOptions: { expiresIn: '1h' },
    });
    const authSessionRepository = new AuthSessionRepository();

    service = new AuthService(usersService, membershipsService, configService, jwtService, authSessionRepository);
  });

  it('logs in valid demo credentials', async () => {
    const result = await service.login({
      email: 'admin@churchos.dev',
      password: 'password123',
    });

    expect(result.tokens.accessToken).toBeDefined();
    expect(result.tokens.refreshToken).toBeDefined();
    expect(result.user.email).toBe('admin@churchos.dev');
    expect(result.user.memberships[0]?.roles).toContain('owner');
  });

  it('refreshes tokens from a valid refresh token', async () => {
    const loginResult = await service.login({
      email: 'admin@churchos.dev',
      password: 'password123',
    });

    const refreshResult = service.refresh(loginResult.tokens.refreshToken);

    expect(refreshResult.tokens.accessToken).toBeDefined();
    expect(refreshResult.tokens.refreshToken).toBeDefined();
    expect(refreshResult.user.id).toBe(loginResult.user.id);
  });

  it('supports idempotent logout', async () => {
    const loginResult = await service.login({
      email: 'admin@churchos.dev',
      password: 'password123',
    });

    expect(service.logout(loginResult.tokens.refreshToken)).toEqual({ ok: true });
    expect(service.logout(loginResult.tokens.refreshToken)).toEqual({ ok: true });
  });

  it('updates current church when membership is active', async () => {
    const loginResult = await service.login({
      email: 'admin@churchos.dev',
      password: 'password123',
    });

    const updatedUser = service.setCurrentChurch(loginResult.user.id, 'chr-riverstone');

    expect(updatedUser.primaryChurchId).toBe('chr-riverstone');
  });

  it('rejects invalid password', async () => {
    await expect(
      service.login({
        email: 'admin@churchos.dev',
        password: 'wrong-password',
      }),
    ).rejects.toThrow('Invalid email or password');
  });
});
