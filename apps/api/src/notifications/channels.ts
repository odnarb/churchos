import type {
  NotificationChannel,
  NotificationDraft,
  NotificationDraftCreateInput,
  NotificationDraftUpdateInput,
  Person,
} from "../../../../packages/shared/src/domain.js";

interface NotificationChannelAdapter {
  buildDeliveryTarget: (person: Person | null, audienceLabel: string) => string;
  buildMessageBody: (draft: NotificationDraft) => string;
  buildMessageSubject: (draft: NotificationDraft) => string | null;
  hasContent: (input: {
    emailBody: string | null;
    emailSubject: string | null;
    messageBody?: string | null;
    summary: string;
    smsText: string | null;
  }) => boolean;
}

const defaultDeliveryTarget = (channel: NotificationChannel, person: Person | null, audienceLabel: string) => {
  if (!person) {
    return audienceLabel;
  }

  if (channel === "push" || channel === "in_app") {
    return `${person.name} (${channel})`;
  }

  if (channel === "webhook") {
    return audienceLabel;
  }

  return `${person.name} ${person.phone}`;
};

const adapterRegistry: Record<NotificationChannel, NotificationChannelAdapter> = {
  email: {
    buildDeliveryTarget: (person, audienceLabel) =>
      person ? `${person.name} <${person.email}>` : audienceLabel,
    buildMessageBody: (draft) => draft.emailBody ?? draft.messageBody ?? draft.summary,
    buildMessageSubject: (draft) => draft.emailSubject ?? draft.messageSubject ?? draft.summary,
    hasContent: (input) => Boolean(input.emailSubject && input.emailBody),
  },
  sms: {
    buildDeliveryTarget: (person, audienceLabel) => defaultDeliveryTarget("sms", person, audienceLabel),
    buildMessageBody: (draft) => draft.smsText ?? draft.messageBody ?? draft.summary,
    buildMessageSubject: () => null,
    hasContent: (input) => Boolean(input.smsText),
  },
  push: {
    buildDeliveryTarget: (person, audienceLabel) =>
      defaultDeliveryTarget("push", person, audienceLabel),
    buildMessageBody: (draft) => draft.messageBody ?? draft.summary,
    buildMessageSubject: (draft) => draft.messageSubject ?? draft.summary,
    hasContent: (input) => Boolean(input.messageBody ?? input.summary),
  },
  in_app: {
    buildDeliveryTarget: (person, audienceLabel) =>
      defaultDeliveryTarget("in_app", person, audienceLabel),
    buildMessageBody: (draft) => draft.messageBody ?? draft.summary,
    buildMessageSubject: (draft) => draft.messageSubject ?? null,
    hasContent: (input) => Boolean(input.messageBody ?? input.summary),
  },
  webhook: {
    buildDeliveryTarget: (_person, audienceLabel) => audienceLabel,
    buildMessageBody: (draft) => draft.messageBody ?? draft.summary,
    buildMessageSubject: (draft) => draft.messageSubject ?? draft.summary,
    hasContent: (input) => Boolean(input.messageBody ?? input.summary),
  },
};

/** Resolves channel-specific delivery and rendering behavior. */
export function getNotificationChannelAdapter(channel: NotificationChannel) {
  return adapterRegistry[channel];
}

/** Checks whether a draft input has enough content for a specific channel. */
export function notificationInputHasChannelContent(
  channel: NotificationChannel,
  input: Pick<
    NotificationDraftCreateInput | NotificationDraftUpdateInput,
    "emailBody" | "emailSubject" | "messageBody" | "summary" | "smsText"
  >,
) {
  return adapterRegistry[channel].hasContent(input);
}
