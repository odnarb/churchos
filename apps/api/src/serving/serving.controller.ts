import { Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import {
  parseAssignmentCreate,
  parseAssignmentRespond,
  parseAssignmentUpdate,
} from "../parseInputs.js";
import { ServingService } from "./serving.service.js";

/** Routes serving-plan and assignment requests to the serving domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class ServingController {
  constructor(@Inject(ServingService) private readonly servingService: ServingService) {}

  @Get("events/:eventId/assignments")
  async assignments(@Param("eventId") eventId: string) {
    return dataResponse(await this.servingService.listAssignmentsForEvent(eventId));
  }

  @Get("events/:eventId/serving")
  async serving(@Param("eventId") eventId: string) {
    return dataResponse(await this.servingService.listAssignmentsForEvent(eventId));
  }

  @Get("assignment-responses")
  async assignmentResponses() {
    return dataResponse(await this.servingService.listAssignmentResponses());
  }

  @Post("events/:eventId/assignments")
  async createAssignment(
    @Param("eventId") eventId: string,
    @Body() body: unknown,
  ) {
    return this.createAssignmentForEvent(eventId, body);
  }

  @Post("events/:eventId/serving/assignments")
  async createServingAssignment(
    @Param("eventId") eventId: string,
    @Body() body: unknown,
  ) {
    return this.createAssignmentForEvent(eventId, body);
  }

  @Patch("events/:eventId/assignments/:assignmentId")
  async updateAssignment(
    @Param("eventId") eventId: string,
    @Param("assignmentId") assignmentId: string,
    @Body() body: unknown,
  ) {
    return this.updateAssignmentForEvent(eventId, assignmentId, body);
  }

  @Patch("events/:eventId/serving/assignments/:assignmentId")
  async updateServingAssignment(
    @Param("eventId") eventId: string,
    @Param("assignmentId") assignmentId: string,
    @Body() body: unknown,
  ) {
    return this.updateAssignmentForEvent(eventId, assignmentId, body);
  }

  @Post("events/:eventId/assignments/:assignmentId/respond")
  async respondAssignment(
    @Param("eventId") eventId: string,
    @Param("assignmentId") assignmentId: string,
    @Body() body: unknown,
  ) {
    return this.respondAssignmentForEvent(eventId, assignmentId, body);
  }

  @Post("events/:eventId/serving/assignments/:assignmentId/respond")
  async respondServingAssignment(
    @Param("eventId") eventId: string,
    @Param("assignmentId") assignmentId: string,
    @Body() body: unknown,
  ) {
    return this.respondAssignmentForEvent(eventId, assignmentId, body);
  }

  private async createAssignmentForEvent(eventId: string, body: unknown) {
    const input = parseOrBadRequest(
      body,
      parseAssignmentCreate,
      "invalid_assignment_create",
    );

    return dataResponse(await this.servingService.createAssignment(eventId, input));
  }

  private async updateAssignmentForEvent(
    eventId: string,
    assignmentId: string,
    body: unknown,
  ) {
    const input = parseOrBadRequest(
      body,
      parseAssignmentUpdate,
      "invalid_assignment_update",
    );

    return dataResponse(
      await this.servingService.updateAssignment(eventId, assignmentId, input),
    );
  }

  private async respondAssignmentForEvent(
    eventId: string,
    assignmentId: string,
    body: unknown,
  ) {
    const input = parseOrBadRequest(
      body,
      parseAssignmentRespond,
      "invalid_assignment_response",
    );

    return dataResponse(
      await this.servingService.respondToAssignment(eventId, assignmentId, input),
    );
  }
}
