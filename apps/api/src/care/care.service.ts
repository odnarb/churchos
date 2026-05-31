import { Inject, Injectable } from "@nestjs/common";

import type {
  TaskCreateInput,
  TaskUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { EventsRepository } from "../events/events.repository.js";
import { badRequest, notFound } from "../httpErrors.js";
import { CareRepository } from "./care.repository.js";

/** Owns care action validation, state transitions, and domain events. */
@Injectable()
export class CareService {
  constructor(
    @Inject(CareRepository)
    private readonly careRepository: CareRepository,
    @Inject(EventsRepository)
    private readonly eventsRepository: EventsRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listCareActions() {
    return this.careRepository.list();
  }

  async getCareAction(careActionId: string) {
    const careAction = await this.careRepository.find(careActionId);

    if (!careAction) {
      notFound("care_action_not_found");
    }

    return careAction;
  }

  async createCareAction(input: TaskCreateInput) {
    const careAction = await this.careRepository.create(input);

    if (!careAction) {
      badRequest("invalid_event_reference");
    }

    this.domainEventBus.publish("care_action.created", careAction.churchId, {
      careActionId: careAction.id,
      eventId: careAction.eventId,
    });

    return careAction;
  }

  async updateCareAction(careActionId: string, input: TaskUpdateInput) {
    if (input.eventId && !(await this.eventsRepository.find(input.eventId))) {
      badRequest("invalid_event_reference");
    }

    const careAction = await this.careRepository.update(careActionId, input);

    if (!careAction) {
      notFound("task_not_found");
    }

    this.domainEventBus.publish("care_action.updated", careAction.churchId, {
      careActionId: careAction.id,
      eventId: careAction.eventId,
      status: careAction.status,
    });

    return careAction;
  }
}
