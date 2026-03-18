import { Injectable } from '@nestjs/common';
import { demoMemberships } from './memberships.mock';
import type { ChurchMembershipRecord } from './memberships.types';

@Injectable()
export class MembershipsRepository {
  findByUserId(userId: string): ChurchMembershipRecord[] {
    return demoMemberships.filter((membership) => membership.userId === userId);
  }

  findByChurchIdAndUserId(churchId: string, userId: string): ChurchMembershipRecord | undefined {
    return demoMemberships.find((membership) => membership.churchId === churchId && membership.userId === userId);
  }
}
