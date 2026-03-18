export type EventSummary = {
  id: string;
  name: string;
  startIso: string;
  venue: string;
};

export type EventDetail = EventSummary & {
  churchId: string;
  hostTeam: string;
  notes: string;
  prepTasks: string[];
};
