import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { MembershipsService } from '../memberships/memberships.service';
import type { SafeUser } from '../users/users.types';
import type { ChurchMembershipRecord } from '../memberships/memberships.types';

type RequestWithMembership = {
  params: {
    churchId?: string;
  };
  user?: SafeUser;
  membership?: ChurchMembershipRecord;
};

@Injectable()
export class ChurchMembershipGuard implements CanActivate {
  constructor(private readonly membershipsService: MembershipsService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithMembership>();
    const churchId = request.params.churchId;
    const userId = request.user?.id;

    if (!churchId || !userId) {
      throw new ForbiddenException('Church membership context is required');
    }

    const membership = this.membershipsService.findByChurchIdAndUserId(churchId, userId);

    if (!membership || membership.status !== 'active') {
      throw new ForbiddenException('User does not have access to this church');
    }

    request.membership = membership;
    return true;
  }
}
