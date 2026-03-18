import { requestJson } from '../../lib/api';

export type TeamSummary = {
  id: string;
  name: string;
  description: string;
};

export type TeamDetail = TeamSummary & {
  churchId: string;
  leaderId: string | null;
};

type TeamListResponse = {
  items: TeamSummary[];
};

export function fetchTeams(
  churchId: string,
  accessToken: string,
  signal?: AbortSignal,
): Promise<TeamSummary[]> {
  return requestJson<TeamListResponse>(`/churches/${churchId}/teams`, {
    method: 'GET',
    accessToken,
    signal,
  }).then((payload) => payload.items);
}

export function fetchTeamById(
  churchId: string,
  teamId: string,
  accessToken: string,
  signal?: AbortSignal,
): Promise<TeamDetail> {
  return requestJson<TeamDetail>(`/churches/${churchId}/teams/${teamId}`, {
    method: 'GET',
    accessToken,
    signal,
  });
}
