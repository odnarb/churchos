import type { EventDetail, EventSummary } from './events.types';

export function toEventSummary(event: EventDetail): EventSummary {
  return {
    id: event.id,
    name: event.name,
    startIso: event.startIso,
    venue: event.venue,
  };
}
