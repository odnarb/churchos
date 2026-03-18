import type { FollowUpQueue } from './follow-up.types';

export const followUpQueueByChurchId: Record<string, FollowUpQueue> = {
  'chr-grace-harbor': {
    items: [
      {
        id: 'fu-001',
        title: 'Check in with new volunteers',
        owner: 'Care Team',
        due: 'Tomorrow',
      },
      {
        id: 'fu-002',
        title: 'Resolve pending assignment responses',
        owner: 'Service Coordinator',
        due: 'Today',
      },
      {
        id: 'fu-003',
        title: 'Confirm childcare team roster',
        owner: 'Family Ministry Lead',
        due: 'Friday',
      },
    ],
  },
  'chr-riverstone': {
    items: [
      {
        id: 'fu-101',
        title: 'Review baptism follow-up notes',
        owner: 'Connections Team',
        due: 'Today',
      },
      {
        id: 'fu-102',
        title: 'Confirm band rehearsal availability',
        owner: 'Worship Coordinator',
        due: 'Thursday',
      },
    ],
  },
};

export const followUpQueue = followUpQueueByChurchId['chr-grace-harbor'];
