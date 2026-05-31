import { Injectable } from "@nestjs/common";

import type {
  NotificationDraft,
  NotificationDraftCreateInput,
  NotificationDraftSendInput,
  NotificationDraftUpdateInput,
  NotificationExecution,
} from "../../../../packages/shared/src/domain.js";

import {
  createNotificationDraftRecord,
  listNotificationDrafts,
  listNotificationExecutions,
  sendNotificationDraftRecord,
  testSendNotificationDraftRecord,
  updateNotificationDraftRecord,
} from "../data/store.js";

/** Notification send or test-send mutation result. */
export interface NotificationSendResult {
  draft: NotificationDraft;
  execution: NotificationExecution;
}

/** Persistence contract for notification draft and execution workflows. */
export abstract class NotificationsRepository {
  abstract createDraft(input: NotificationDraftCreateInput): Promise<NotificationDraft | null>;
  abstract listDrafts(): Promise<NotificationDraft[]>;
  abstract listExecutions(): Promise<NotificationExecution[]>;
  abstract sendDraft(
    draftId: string,
    input: NotificationDraftSendInput,
  ): Promise<NotificationSendResult | null>;
  abstract testSendDraft(
    draftId: string,
    input: NotificationDraftSendInput,
  ): Promise<NotificationSendResult | null>;
  abstract updateDraft(
    draftId: string,
    input: NotificationDraftUpdateInput,
  ): Promise<NotificationDraft | null>;
}

/** Store-backed notification repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreNotificationsRepository implements NotificationsRepository {
  createDraft(input: NotificationDraftCreateInput) {
    return createNotificationDraftRecord(input);
  }

  listDrafts() {
    return listNotificationDrafts();
  }

  listExecutions() {
    return listNotificationExecutions();
  }

  sendDraft(draftId: string, input: NotificationDraftSendInput) {
    return sendNotificationDraftRecord(draftId, input);
  }

  testSendDraft(draftId: string, input: NotificationDraftSendInput) {
    return testSendNotificationDraftRecord(draftId, input);
  }

  updateDraft(draftId: string, input: NotificationDraftUpdateInput) {
    return updateNotificationDraftRecord(draftId, input);
  }
}
