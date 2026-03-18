import { Injectable } from '@nestjs/common';
import { demoUsers } from './users.mock';
import type { UserRecord } from './users.types';

@Injectable()
export class UsersRepository {
  findByEmail(email: string): UserRecord | undefined {
    return demoUsers.find((user) => user.email.toLowerCase() === email.toLowerCase());
  }

  findById(userId: string): UserRecord | undefined {
    return demoUsers.find((user) => user.id === userId);
  }

  updatePreferredChurchId(userId: string, preferredChurchId: string | null): UserRecord | undefined {
    const user = this.findById(userId);

    if (!user) {
      return undefined;
    }

    user.preferredChurchId = preferredChurchId;
    return user;
  }
}
