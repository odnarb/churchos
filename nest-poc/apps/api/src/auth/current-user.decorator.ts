import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { SafeUser } from '../users/users.types';

export const CurrentUser = createParamDecorator((_: unknown, context: ExecutionContext): SafeUser | undefined => {
  const request = context.switchToHttp().getRequest();
  return request.user as SafeUser | undefined;
});
