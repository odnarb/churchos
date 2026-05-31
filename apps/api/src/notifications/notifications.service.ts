import { Inject, Injectable } from "@nestjs/common";

import type {
  NotificationDraftCreateInput,
  NotificationDraftSendInput,
  NotificationDraftUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { badRequest, notFound } from "../httpErrors.js";
import { NotificationsRepository } from "./notifications.repository.js";

/** Owns notification draft validation, delivery transitions, and domain events. */
@Injectable()
export class NotificationsService {
  constructor(
    @Inject(NotificationsRepository)
    private readonly notificationsRepository: NotificationsRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listDrafts() {
    return this.notificationsRepository.listDrafts();
  }

  listExecutions() {
    return this.notificationsRepository.listExecutions();
  }

  async createDraft(input: NotificationDraftCreateInput) {
    const draft = await this.notificationsRepository.createDraft(input);

    if (!draft) {
      badRequest("invalid_notification_target");
    }

    this.domainEventBus.publish("notification_draft.created", draft.churchId, {
      draftId: draft.id,
      targetId: draft.targetId,
      targetType: draft.targetType,
    });

    return draft;
  }

  async updateDraft(draftId: string, input: NotificationDraftUpdateInput) {
    const draft = await this.notificationsRepository.updateDraft(draftId, input);

    if (!draft) {
      notFound("notification_draft_not_found");
    }

    this.domainEventBus.publish("notification_draft.updated", draft.churchId, {
      draftId: draft.id,
    });

    return draft;
  }

  async sendDraft(draftId: string, input: NotificationDraftSendInput) {
    const result = await this.notificationsRepository.sendDraft(draftId, input);

    if (!result) {
      notFound("notification_draft_not_found_or_not_sendable");
    }

    this.domainEventBus.publish("notification.sent", result.draft.churchId, {
      draftId: result.draft.id,
      executionId: result.execution.id,
    });

    return result;
  }

  async testSendDraft(draftId: string, input: NotificationDraftSendInput) {
    const result = await this.notificationsRepository.testSendDraft(draftId, input);

    if (!result) {
      notFound("notification_draft_not_found_or_not_sendable");
    }

    this.domainEventBus.publish("notification.tested", result.draft.churchId, {
      draftId: result.draft.id,
      executionId: result.execution.id,
    });

    return result;
  }
}
