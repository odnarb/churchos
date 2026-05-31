import { Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import {
  parseNotificationDraftCreate,
  parseNotificationDraftSend,
  parseNotificationDraftUpdate,
} from "../parseInputs.js";
import { NotificationsService } from "./notifications.service.js";

/** Routes notification draft and execution requests to the notification service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class NotificationsController {
  constructor(@Inject(NotificationsService) private readonly notificationsService: NotificationsService) {}

  @Get("notification-drafts")
  async notificationDrafts() {
    return dataResponse(await this.notificationsService.listDrafts());
  }

  @Get("notification-executions")
  async notificationExecutions() {
    return dataResponse(await this.notificationsService.listExecutions());
  }

  @Post("notification-drafts")
  async createNotificationDraft(@Body() body: unknown) {
    const input = parseOrBadRequest(
      body,
      parseNotificationDraftCreate,
      "invalid_notification_draft_create",
    );

    return dataResponse(await this.notificationsService.createDraft(input));
  }

  @Patch("notification-drafts/:draftId")
  async updateNotificationDraft(
    @Param("draftId") draftId: string,
    @Body() body: unknown,
  ) {
    const input = parseOrBadRequest(
      body,
      parseNotificationDraftUpdate,
      "invalid_notification_draft_update",
    );

    return dataResponse(await this.notificationsService.updateDraft(draftId, input));
  }

  @Post("notification-drafts/:draftId/send")
  async sendNotificationDraft(
    @Param("draftId") draftId: string,
    @Body() body: unknown,
  ) {
    const input = parseOrBadRequest(
      body,
      parseNotificationDraftSend,
      "invalid_notification_send",
    );

    return dataResponse(await this.notificationsService.sendDraft(draftId, input));
  }

  @Post("notification-drafts/:draftId/test-send")
  async testSendNotificationDraft(
    @Param("draftId") draftId: string,
    @Body() body: unknown,
  ) {
    const input = parseOrBadRequest(
      body,
      parseNotificationDraftSend,
      "invalid_notification_test_send",
    );

    return dataResponse(await this.notificationsService.testSendDraft(draftId, input));
  }
}
