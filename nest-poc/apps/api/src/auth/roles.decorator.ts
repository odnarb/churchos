import { SetMetadata } from '@nestjs/common';
import type { ChurchRole } from '../memberships/memberships.types';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: ChurchRole[]) => SetMetadata(ROLES_KEY, roles);
