import { Inject, Injectable } from "@nestjs/common";

import type {
  EventCreateInput,
  EventUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { badRequest, notFound } from "../httpErrors.js";
import { EventsRepository } from "./events.repository.js";

/** Owns event workflow validation, state transitions, and domain events. */
@Injectable()
export class EventsService {
  constructor(
    @Inject(EventsRepository)
    private readonly eventsRepository: EventsRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listEvents() {
    return this.eventsRepository.list();
  }

  async createEvent(input: EventCreateInput) {
    const event = await this.eventsRepository.create(input);

    if (!event) {
      badRequest("invalid_team_reference");
    }

    this.domainEventBus.publish("event.created", event.churchId, {
      eventId: event.id,
      teamId: event.teamId,
    });

    return event;
  }

  async getEvent(eventId: string) {
    const event = await this.eventsRepository.find(eventId);

    if (!event) {
      notFound("event_not_found");
    }

    return event;
  }

  async updateEvent(eventId: string, input: EventUpdateInput) {
    const event = await this.eventsRepository.update(eventId, input);

    if (!event) {
      notFound("event_not_found");
    }

    this.domainEventBus.publish("event.updated", event.churchId, {
      eventId: event.id,
      teamId: event.teamId,
    });

    return event;
  }
}
