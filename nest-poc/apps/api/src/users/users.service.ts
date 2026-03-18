import { Injectable } from '@nestjs/common';
import { MembershipsService } from '../memberships/memberships.service';
import { UsersRepository } from './users.repository';
import type { SafeUser, UserRecord } from './users.types';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly membershipsService: MembershipsService,
  ) {}

  findByEmail(email: string): UserRecord | undefined {
    return this.usersRepository.findByEmail(email);
  }

  findById(userId: string): UserRecord | undefined {
    return this.usersRepository.findById(userId);
  }

  updatePreferredChurchId(userId: string, churchId: string | null): UserRecord | undefined {
    return this.usersRepository.updatePreferredChurchId(userId, churchId);
  }

  toSafeUser(user: UserRecord): SafeUser {
    const { passwordHash: _passwordHash, ...safeUser } = user;
    const memberships = this.membershipsService.listSafeMembershipsForUser(user.id);
    const activeMembershipChurchIds = memberships
      .filter((membership) => membership.status === 'active')
      .map((membership) => membership.churchId);

    const primaryChurchId =
      (user.preferredChurchId && activeMembershipChurchIds.includes(user.preferredChurchId)
        ? user.preferredChurchId
        : null) ?? activeMembershipChurchIds[0] ?? null;

    return {
      ...safeUser,
      memberships,
      primaryChurchId,
    };
  }
}
