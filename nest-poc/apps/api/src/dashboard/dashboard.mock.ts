import type { DashboardSummary } from './dashboard.types';

export const dashboardSummaryByChurchId: Record<string, DashboardSummary> = {
  'chr-grace-harbor': {
    cards: [
      {
        key: 'weekend-service',
        title: 'Weekend Service',
        detail: 'Sunday 9:30 AM at Main Sanctuary',
      },
      {
        key: 'open-follow-ups',
        title: 'Open Follow-Ups',
        detail: '12 pending responses and tasks',
      },
      {
        key: 'serving-gaps',
        title: 'Serving Gaps',
        detail: '3 unassigned positions this week',
      },
    ],
  },
  'chr-riverstone': {
    cards: [
      {
        key: 'weekend-service',
        title: 'Weekend Service',
        detail: 'Sunday 11:00 AM at Riverstone Auditorium',
      },
      {
        key: 'open-follow-ups',
        title: 'Open Follow-Ups',
        detail: '5 pending conversations after newcomer lunch',
      },
      {
        key: 'serving-gaps',
        title: 'Serving Gaps',
        detail: '1 hospitality opening and 2 production swaps',
      },
    ],
  },
};

export const dashboardSummary = dashboardSummaryByChurchId['chr-grace-harbor'];
