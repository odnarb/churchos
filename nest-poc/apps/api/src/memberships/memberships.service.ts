import { Injectable } from '@nestjs/common';
import { ChurchesService } from '../churches/churches.service';
import { MembershipsRepository } from './memberships.repository';
import type { ChurchMembershipRecord, SafeChurchMembership } from './memberships.types';

@Injectable()
export class MembershipsService {
  constructor(
    private readonly membershipsRepository: MembershipsRepository,
    private readonly churchesService: ChurchesService,
  ) {}

  listByUserId(userId: string): ChurchMembershipRecord[] {
    return this.membershipsRepository.findByUserId(userId);
  }

  findByChurchIdAndUserId(churchId: string, userId: string): ChurchMembershipRecord | undefined {
    return this.membershipsRepository.findByChurchIdAndUserId(churchId, userId);
  }

  hasActiveMembership(userId: string, churchId: string): boolean {
    const membership = this.findByChurchIdAndUserId(churchId, userId);
    return membership?.status === 'active';
  }

  listSafeMembershipsForUser(userId: string): SafeChurchMembership[] {
    return this.listByUserId(userId)
      .map((membership) => {
        const church = this.churchesService.findById(membership.churchId);

        if (!church) {
          return undefined;
        }

        return {
          id: membership.id,
          churchId: membership.churchId,
          churchName: church.name,
          churchSlug: church.slug,
          roles: membership.roles,
          status: membership.status,
        } satisfies SafeChurchMembership;
      })
      .filter((membership): membership is SafeChurchMembership => membership !== undefined);
  }
}
