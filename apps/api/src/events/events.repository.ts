import { Injectable } from "@nestjs/common";

import type {
  Event,
  EventCreateInput,
  EventUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createEventRecord,
  findEvent,
  listEvents,
  updateEventRecord,
} from "../data/store.js";

/** Persistence contract for event workflows. */
export abstract class EventsRepository {
  abstract create(input: EventCreateInput): Promise<Event | null>;
  abstract find(eventId: string): Promise<Event | null>;
  abstract list(): Promise<Event[]>;
  abstract update(eventId: string, input: EventUpdateInput): Promise<Event | null>;
}

/** Store-backed event repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreEventsRepository implements EventsRepository {
  create(input: EventCreateInput) {
    return createEventRecord(input);
  }

  find(eventId: string) {
    return findEvent(eventId);
  }

  list() {
    return listEvents();
  }

  update(eventId: string, input: EventUpdateInput) {
    return updateEventRecord(eventId, input);
  }
}
