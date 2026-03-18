import { requestJson } from '../../lib/api';

export type EventSummary = {
  id: string;
  name: string;
  startIso: string;
  venue: string;
};

export type EventDetail = EventSummary & {
  hostTeam: string;
  notes: string;
  prepTasks: string[];
};

type EventListResponse = {
  items: EventSummary[];
};

function churchEventsPath(churchId: string): string {
  return `/churches/${churchId}/events`;
}

export async function fetchEvents(
  churchId: string,
  accessToken: string,
  signal?: AbortSignal,
): Promise<EventSummary[]> {
  const payload = await requestJson<EventListResponse>(churchEventsPath(churchId), {
    method: 'GET',
    accessToken,
    signal,
  });
  return payload.items;
}

export function fetchEventById(
  churchId: string,
  eventId: string,
  accessToken: string,
  signal?: AbortSignal,
): Promise<EventDetail> {
  return requestJson<EventDetail>(`${churchEventsPath(churchId)}/${eventId}`, {
    method: 'GET',
    accessToken,
    signal,
  });
}
