import { requestJson } from '../../lib/api';

export type FollowUpItem = {
  id: string;
  title: string;
  owner: string;
  due: string;
};

type FollowUpQueue = {
  items: FollowUpItem[];
};

export function fetchFollowUpQueue(
  churchId: string,
  accessToken: string,
  signal?: AbortSignal,
): Promise<FollowUpQueue> {
  return requestJson<FollowUpQueue>(`/churches/${churchId}/follow-up/items`, {
    method: 'GET',
    accessToken,
    signal,
  });
}
