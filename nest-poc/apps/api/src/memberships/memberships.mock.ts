import type { ChurchMembershipRecord } from './memberships.types';

export const demoMemberships: ChurchMembershipRecord[] = [
  {
    id: 'mem-admin-grace-harbor',
    churchId: 'chr-grace-harbor',
    userId: 'usr-admin-001',
    roles: ['owner', 'admin'],
    status: 'active',
  },
  {
    id: 'mem-admin-riverstone',
    churchId: 'chr-riverstone',
    userId: 'usr-admin-001',
    roles: ['admin'],
    status: 'active',
  },
  {
    id: 'mem-operator-grace-harbor',
    churchId: 'chr-grace-harbor',
    userId: 'usr-operator-001',
    roles: ['coordinator'],
    status: 'active',
  },
  {
    id: 'mem-viewer-grace-harbor',
    churchId: 'chr-grace-harbor',
    userId: 'usr-viewer-001',
    roles: ['leader'],
    status: 'active',
  },
];
