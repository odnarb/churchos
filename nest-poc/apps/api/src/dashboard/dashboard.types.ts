export type DashboardCard = {
  key: string;
  title: string;
  detail: string;
};

export type DashboardSummary = {
  cards: DashboardCard[];
};
