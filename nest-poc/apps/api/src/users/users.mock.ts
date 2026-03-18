import { hashSync } from 'bcryptjs';
import type { UserRecord } from './users.types';

export const demoUsers: UserRecord[] = [
  {
    id: 'usr-admin-001',
    email: 'admin@churchos.dev',
    displayName: 'Admin Demo',
    passwordHash: hashSync('password123', 10),
    isActive: true,
    preferredChurchId: 'chr-grace-harbor',
  },
  {
    id: 'usr-operator-001',
    email: 'operator@churchos.dev',
    displayName: 'Operator Demo',
    passwordHash: hashSync('password123', 10),
    isActive: true,
    preferredChurchId: 'chr-grace-harbor',
  },
  {
    id: 'usr-viewer-001',
    email: 'viewer@churchos.dev',
    displayName: 'Leader Demo',
    passwordHash: hashSync('password123', 10),
    isActive: true,
    preferredChurchId: 'chr-grace-harbor',
  },
];
