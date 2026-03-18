import { requestJson } from '../../lib/api';

export type DashboardCard = {
  key: string;
  title: string;
  detail: string;
};

export type DashboardSummary = {
  cards: DashboardCard[];
};

export function fetchDashboardSummary(
  churchId: string,
  accessToken: string,
  signal?: AbortSignal,
): Promise<DashboardSummary> {
  return requestJson<DashboardSummary>(`/churches/${churchId}/dashboard/summary`, {
    method: 'GET',
    accessToken,
    signal,
  });
}
