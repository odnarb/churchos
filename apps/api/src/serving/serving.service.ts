import { Inject, Injectable } from "@nestjs/common";

import type {
  AssignmentCreateInput,
  AssignmentRespondInput,
  AssignmentUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { badRequest, notFound } from "../httpErrors.js";
import { PeopleRepository } from "../people/people.repository.js";
import { ServingRepository } from "./serving.repository.js";

/** Owns serving assignment validation, state transitions, and domain events. */
@Injectable()
export class ServingService {
  constructor(
    @Inject(ServingRepository)
    private readonly servingRepository: ServingRepository,
    @Inject(PeopleRepository)
    private readonly peopleRepository: PeopleRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listAssignmentsForEvent(eventId: string) {
    return this.servingRepository.listAssignmentsForEvent(eventId);
  }

  listAssignmentResponses() {
    return this.servingRepository.listAssignmentResponses();
  }

  async createAssignment(eventId: string, input: AssignmentCreateInput) {
    await this.ensureAssigneeReference(input.assigneeUserId);
    const assignment = await this.servingRepository.createAssignment(eventId, input);

    if (!assignment) {
      notFound("event_not_found");
    }

    this.domainEventBus.publish("assignment.created", assignment.churchId, {
      assignmentId: assignment.id,
      eventId: assignment.eventId,
    });

    return assignment;
  }

  async updateAssignment(
    eventId: string,
    assignmentId: string,
    input: AssignmentUpdateInput,
  ) {
    await this.ensureAssigneeReference(input.assigneeUserId);
    const assignment = await this.servingRepository.updateAssignment(
      eventId,
      assignmentId,
      input,
    );

    if (!assignment) {
      notFound("assignment_not_found");
    }

    this.domainEventBus.publish("assignment.updated", assignment.churchId, {
      assignmentId: assignment.id,
      eventId: assignment.eventId,
    });

    return assignment;
  }

  async respondToAssignment(
    eventId: string,
    assignmentId: string,
    input: AssignmentRespondInput,
  ) {
    const result = await this.servingRepository.respondToAssignment(
      eventId,
      assignmentId,
      input,
    );

    if (!result) {
      notFound("assignment_not_found_or_not_respondable");
    }

    this.domainEventBus.publish(
      input.response === "confirmed" ? "assignment.confirmed" : "assignment.declined",
      result.assignment.churchId,
      {
        assignmentId: result.assignment.id,
        eventId: result.assignment.eventId,
      },
    );

    return result;
  }

  private async ensureAssigneeReference(personId: string | null) {
    if (!personId) {
      return;
    }

    const peopleIds = new Set((await this.peopleRepository.list()).map((person) => person.id));

    if (!peopleIds.has(personId)) {
      badRequest("invalid_person_reference");
    }
  }
}
