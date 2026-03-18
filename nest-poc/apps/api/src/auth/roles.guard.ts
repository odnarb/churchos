import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import type { ChurchRole, SafeChurchMembership } from '../memberships/memberships.types';

type RequestWithUser = {
  user?: {
    memberships?: SafeChurchMembership[];
  };
  membership?: {
    roles?: ChurchRole[];
  };
};

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<ChurchRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const membershipRoles = request.membership?.roles ?? [];

    if (membershipRoles.length > 0) {
      return requiredRoles.some((role) => membershipRoles.includes(role));
    }

    const userRoles = request.user?.memberships?.flatMap((membership) => membership.roles) ?? [];

    return requiredRoles.some((role) => userRoles.includes(role));
  }
}
