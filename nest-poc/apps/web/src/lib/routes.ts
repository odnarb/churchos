export const appRoutes = {
  signIn: '/sign-in',
  dashboard: '/dashboard',
  calendar: '/calendar',
  followUp: '/follow-up',
  teams: '/teams',
  eventDetail: (eventId: string) => `/events/${eventId}`,
  servingPlan: (eventId: string) => `/events/${eventId}/serving-plan`,
};

export type PrimaryNavItem = {
  label: string;
  path: string;
  description: string;
};

export const primaryNavItems: PrimaryNavItem[] = [
  {
    label: 'Dashboard',
    path: appRoutes.dashboard,
    description: 'Overview and quick actions',
  },
  {
    label: 'Calendar',
    path: appRoutes.calendar,
    description: 'Weekly schedule and events',
  },
  {
    label: 'Follow-Up Queue',
    path: appRoutes.followUp,
    description: 'Tasks and post-service actions',
  },
  {
    label: 'Teams',
    path: appRoutes.teams,
    description: 'Ministry teams and volunteer groups',
  },
];
