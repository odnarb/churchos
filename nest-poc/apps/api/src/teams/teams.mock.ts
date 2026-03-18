import type { TeamRecord } from './teams.types';

export const mockTeams: TeamRecord[] = [
  {
    id: 'team-worship',
    churchId: 'chr-grace-harbor',
    name: 'Worship Team',
    description: 'Music and creative arts for weekend services.',
    leaderId: 'usr-operator-001',
  },
  {
    id: 'team-hospitality',
    churchId: 'chr-grace-harbor',
    name: 'Hospitality Team',
    description: 'Greeting, welcome desks, and first impressions.',
    leaderId: 'usr-operator-001',
  },
  {
    id: 'team-children',
    churchId: 'chr-grace-harbor',
    name: "Children's Ministry",
    description: 'Teaching and care for children during and between services.',
    leaderId: null,
  },
  {
    id: 'team-av',
    churchId: 'chr-grace-harbor',
    name: 'A/V & Production',
    description: 'Sound, lighting, and video production for all services.',
    leaderId: 'usr-viewer-001',
  },
  {
    id: 'team-worship-rs',
    churchId: 'chr-riverstone',
    name: 'Worship Team',
    description: 'Music and creative arts for Riverstone services.',
    leaderId: null,
  },
  {
    id: 'team-connections-rs',
    churchId: 'chr-riverstone',
    name: 'Connections Team',
    description: 'Integration and newcomer follow-up ministry.',
    leaderId: null,
  },
];
