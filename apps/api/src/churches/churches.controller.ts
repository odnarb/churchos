import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "./church-context.guard.js";
import {
  createAssignmentRecord,
  createEventRecord,
  createNotificationDraftRecord,
  createPersonRecord,
  createTaskRecord,
  createTeamRecord,
  findEvent,
  listActivity,
  listAssignmentResponses,
  listAssignmentsForEvent,
  listEvents,
  listNotificationDrafts,
  listNotificationExecutions,
  listPeople,
  listTasks,
  listTeams,
  respondToAssignmentRecord,
  sendNotificationDraftRecord,
  testSendNotificationDraftRecord,
  updateAssignmentRecord,
  updateEventRecord,
  updateNotificationDraftRecord,
  updatePersonRecord,
  updateTaskRecord,
  updateTeamRecord,
} from "../data/store.js";
import { badRequest, notFound } from "../httpErrors.js";
import {
  parseAssignmentCreate,
  parseAssignmentRespond,
  parseAssignmentUpdate,
  parseEventCreate,
  parseEventUpdate,
  parseNotificationDraftCreate,
  parseNotificationDraftSend,
  parseNotificationDraftUpdate,
  parsePersonInput,
  parseTaskCreate,
  parseTaskUpdate,
  parseTeamInput,
} from "../parseInputs.js";

@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class ChurchesController {
  @Get("events")
  async events() {
    return { data: await listEvents() };
  }

  @Post("events")
  async createEvent(@Body() body: unknown) {
    const input = parseEventCreate(body);

    if (!input) {
      badRequest("invalid_event_create");
    }

    const event = await createEventRecord(input);

    if (!event) {
      badRequest("invalid_team_reference");
    }

    return { data: event };
  }

  @Get("events/:eventId")
  async event(@Param("eventId") eventId: string) {
    const event = await findEvent(eventId);

    if (!event) {
      notFound("event_not_found");
    }

    return { data: event };
  }

  @Patch("events/:eventId")
  async updateEvent(@Param("eventId") eventId: string, @Body() body: unknown) {
    const input = parseEventUpdate(body);

    if (!input) {
      badRequest("invalid_event_update");
    }

    const event = await updateEventRecord(eventId, input);

    if (!event) {
      notFound("event_not_found");
    }

    return { data: event };
  }

  @Get("events/:eventId/assignments")
  async assignments(@Param("eventId") eventId: string) {
    return {
      data: await listAssignmentsForEvent(eventId),
    };
  }

  @Get("assignment-responses")
  async assignmentResponses() {
    return { data: await listAssignmentResponses() };
  }

  @Post("events/:eventId/assignments")
  async createAssignment(
    @Param("eventId") eventId: string,
    @Body() body: unknown,
  ) {
    const input = parseAssignmentCreate(body);

    if (!input) {
      badRequest("invalid_assignment_create");
    }

    const peopleIds = new Set((await listPeople()).map((person) => person.id));

    if (input.assigneeUserId && !peopleIds.has(input.assigneeUserId)) {
      badRequest("invalid_person_reference");
    }

    const assignment = await createAssignmentRecord(eventId, input);

    if (!assignment) {
      notFound("event_not_found");
    }

    return { data: assignment };
  }

  @Patch("events/:eventId/assignments/:assignmentId")
  async updateAssignment(
    @Param("eventId") eventId: string,
    @Param("assignmentId") assignmentId: string,
    @Body() body: unknown,
  ) {
    const update = parseAssignmentUpdate(body);

    if (!update) {
      badRequest("invalid_assignment_update");
    }

    const peopleIds = new Set((await listPeople()).map((person) => person.id));

    if (update.assigneeUserId && !peopleIds.has(update.assigneeUserId)) {
      badRequest("invalid_person_reference");
    }

    const assignment = await updateAssignmentRecord(eventId, assignmentId, update);

    if (!assignment) {
      notFound("assignment_not_found");
    }

    return { data: assignment };
  }

  @Post("events/:eventId/assignments/:assignmentId/respond")
  async respondAssignment(
    @Param("eventId") eventId: string,
    @Param("assignmentId") assignmentId: string,
    @Body() body: unknown,
  ) {
    const input = parseAssignmentRespond(body);

    if (!input) {
      badRequest("invalid_assignment_response");
    }

    const result = await respondToAssignmentRecord(eventId, assignmentId, input);

    if (!result) {
      notFound("assignment_not_found_or_not_respondable");
    }

    return { data: result };
  }

  @Get("tasks")
  async tasks() {
    return { data: await listTasks() };
  }

  @Post("tasks")
  async createTask(@Body() body: unknown) {
    const input = parseTaskCreate(body);

    if (!input) {
      badRequest("invalid_task_create");
    }

    const task = await createTaskRecord(input);

    if (!task) {
      badRequest("invalid_event_reference");
    }

    return { data: task };
  }

  @Patch("tasks/:taskId")
  async updateTask(@Param("taskId") taskId: string, @Body() body: unknown) {
    const update = parseTaskUpdate(body);

    if (!update) {
      badRequest("invalid_task_update");
    }

    if (update.eventId && !(await findEvent(update.eventId))) {
      badRequest("invalid_event_reference");
    }

    const task = await updateTaskRecord(taskId, update);

    if (!task) {
      notFound("task_not_found");
    }

    return { data: task };
  }

  @Get("teams")
  async teams() {
    return { data: await listTeams() };
  }

  @Post("teams")
  async createTeam(@Body() body: unknown) {
    const input = parseTeamInput(body);

    if (!input) {
      badRequest("invalid_team_create");
    }

    return { data: await createTeamRecord(input) };
  }

  @Patch("teams/:teamId")
  async updateTeam(@Param("teamId") teamId: string, @Body() body: unknown) {
    const input = parseTeamInput(body);

    if (!input) {
      badRequest("invalid_team_update");
    }

    const team = await updateTeamRecord(teamId, input);

    if (!team) {
      notFound("team_not_found");
    }

    return { data: team };
  }

  @Get("people")
  async people() {
    return { data: await listPeople() };
  }

  @Post("people")
  async createPerson(@Body() body: unknown) {
    const input = parsePersonInput(body);

    if (!input) {
      badRequest("invalid_person_create");
    }

    const teamIds = new Set((await listTeams()).map((team) => team.id));

    if (!input.teamIds.every((teamId) => teamIds.has(teamId))) {
      badRequest("invalid_team_reference");
    }

    const person = await createPersonRecord(input);

    if (!person) {
      badRequest("invalid_person_create");
    }

    return { data: person };
  }

  @Patch("people/:personId")
  async updatePerson(@Param("personId") personId: string, @Body() body: unknown) {
    const input = parsePersonInput(body);

    if (!input) {
      badRequest("invalid_person_update");
    }

    const teamIds = new Set((await listTeams()).map((team) => team.id));

    if (!input.teamIds.every((teamId) => teamIds.has(teamId))) {
      badRequest("invalid_team_reference");
    }

    const person = await updatePersonRecord(personId, input);

    if (!person) {
      notFound("person_not_found");
    }

    return { data: person };
  }

  @Get("activity")
  async activity() {
    return { data: await listActivity() };
  }

  @Get("notification-drafts")
  async notificationDrafts() {
    return { data: await listNotificationDrafts() };
  }

  @Get("notification-executions")
  async notificationExecutions() {
    return { data: await listNotificationExecutions() };
  }

  @Post("notification-drafts")
  async createNotificationDraft(@Body() body: unknown) {
    const input = parseNotificationDraftCreate(body);

    if (!input) {
      badRequest("invalid_notification_draft_create");
    }

    const draft = await createNotificationDraftRecord(input);

    if (!draft) {
      badRequest("invalid_notification_target");
    }

    return { data: draft };
  }

  @Patch("notification-drafts/:draftId")
  async updateNotificationDraft(
    @Param("draftId") draftId: string,
    @Body() body: unknown,
  ) {
    const input = parseNotificationDraftUpdate(body);

    if (!input) {
      badRequest("invalid_notification_draft_update");
    }

    const draft = await updateNotificationDraftRecord(draftId, input);

    if (!draft) {
      notFound("notification_draft_not_found");
    }

    return { data: draft };
  }

  @Post("notification-drafts/:draftId/send")
  async sendNotificationDraft(
    @Param("draftId") draftId: string,
    @Body() body: unknown,
  ) {
    const input = parseNotificationDraftSend(body);

    if (!input) {
      badRequest("invalid_notification_send");
    }

    const result = await sendNotificationDraftRecord(draftId, input);

    if (!result) {
      notFound("notification_draft_not_found_or_not_sendable");
    }

    return { data: result };
  }

  @Post("notification-drafts/:draftId/test-send")
  async testSendNotificationDraft(
    @Param("draftId") draftId: string,
    @Body() body: unknown,
  ) {
    const input = parseNotificationDraftSend(body);

    if (!input) {
      badRequest("invalid_notification_test_send");
    }

    const result = await testSendNotificationDraftRecord(draftId, input);

    if (!result) {
      notFound("notification_draft_not_found_or_not_sendable");
    }

    return { data: result };
  }
}
