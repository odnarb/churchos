import { Injectable } from "@nestjs/common";

import type {
  Assignment,
  AssignmentCreateInput,
  AssignmentRespondInput,
  AssignmentResponse,
  AssignmentUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createAssignmentRecord,
  listAssignmentResponses,
  listAssignmentsForEvent,
  respondToAssignmentRecord,
  updateAssignmentRecord,
} from "../data/store.js";

/** Assignment response mutation result. */
export interface AssignmentResponseResult {
  assignment: Assignment;
  response: AssignmentResponse;
}

/** Persistence contract for serving-plan workflows. */
export abstract class ServingRepository {
  abstract createAssignment(eventId: string, input: AssignmentCreateInput): Promise<Assignment | null>;
  abstract listAssignmentResponses(): Promise<AssignmentResponse[]>;
  abstract listAssignmentsForEvent(eventId: string): Promise<Assignment[]>;
  abstract respondToAssignment(
    eventId: string,
    assignmentId: string,
    input: AssignmentRespondInput,
  ): Promise<AssignmentResponseResult | null>;
  abstract updateAssignment(
    eventId: string,
    assignmentId: string,
    input: AssignmentUpdateInput,
  ): Promise<Assignment | null>;
}

/** Store-backed serving repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreServingRepository implements ServingRepository {
  createAssignment(eventId: string, input: AssignmentCreateInput) {
    return createAssignmentRecord(eventId, input);
  }

  listAssignmentResponses() {
    return listAssignmentResponses();
  }

  listAssignmentsForEvent(eventId: string) {
    return listAssignmentsForEvent(eventId);
  }

  respondToAssignment(
    eventId: string,
    assignmentId: string,
    input: AssignmentRespondInput,
  ) {
    return respondToAssignmentRecord(eventId, assignmentId, input);
  }

  updateAssignment(eventId: string, assignmentId: string, input: AssignmentUpdateInput) {
    return updateAssignmentRecord(eventId, assignmentId, input);
  }
}
