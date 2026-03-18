import type { EventDetail } from './events.types';

export const mockEvents: EventDetail[] = [
  {
    id: 'evt-sun-930',
    churchId: 'chr-grace-harbor',
    name: 'Sunday Worship Service',
    startIso: '2026-03-22T09:30:00-04:00',
    venue: 'Main Sanctuary',
    hostTeam: 'Sunday Ops',
    notes: 'Prepare communion tables and update welcome slides before doors open.',
    prepTasks: ['Confirm host roster', 'Sound check at 8:15 AM', 'Print announcement cards'],
  },
  {
    id: 'evt-wed-prayer',
    churchId: 'chr-grace-harbor',
    name: 'Midweek Prayer Night',
    startIso: '2026-03-25T19:00:00-04:00',
    venue: 'Prayer Chapel',
    hostTeam: 'Prayer Ministry',
    notes: 'Set up circle seating and distribute prayer cards at entry.',
    prepTasks: ['Open prayer request form', 'Prepare response follow-up list'],
  },
  {
    id: 'evt-youth-friday',
    churchId: 'chr-grace-harbor',
    name: 'Youth Gathering',
    startIso: '2026-03-27T18:30:00-04:00',
    venue: 'Student Hall',
    hostTeam: 'Youth Leaders',
    notes: 'Coordinate parent pickup flow and volunteer check-in coverage.',
    prepTasks: ['Confirm room assignments', 'Stage game materials', 'Review safety checklist'],
  },
];
