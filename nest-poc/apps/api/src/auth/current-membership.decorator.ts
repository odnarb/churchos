import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { ChurchMembershipRecord } from '../memberships/memberships.types';

export const CurrentMembership = createParamDecorator((_: unknown, context: ExecutionContext): ChurchMembershipRecord | undefined => {
  const request = context.switchToHttp().getRequest();
  return request.membership as ChurchMembershipRecord | undefined;
});
