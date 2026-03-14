import type { NotificationChannel } from "../../../../packages/shared/src/domain.js";

export interface NotificationChannelGuide {
  bodyLimit: number | null;
  label: string;
  note: string;
  subjectLimit: number | null;
}

export const notificationChannelGuides: Record<NotificationChannel, NotificationChannelGuide> = {
  email: {
    label: "Email",
    note: "Best for fuller context and explicit follow-up.",
    subjectLimit: 80,
    bodyLimit: 1200,
  },
  sms: {
    label: "SMS",
    note: "Keep it tight. This should read cleanly on a lock screen.",
    subjectLimit: null,
    bodyLimit: 160,
  },
  push: {
    label: "Mobile push",
    note: "Short subject and short body. Aim for urgency without noise.",
    subjectLimit: 60,
    bodyLimit: 140,
  },
  in_app: {
    label: "In-app",
    note: "Useful for richer internal prompts with a clear next action.",
    subjectLimit: 80,
    bodyLimit: 280,
  },
  webhook: {
    label: "Webhook",
    note: "Treat this like machine-facing context, not a human notification.",
    subjectLimit: 120,
    bodyLimit: 2000,
  },
};

export const notificationChannelOptions = Object.entries(notificationChannelGuides).map(
  ([value, guide]) => ({
    value: value as NotificationChannel,
    label: guide.label,
  }),
);

export function truncateForChannel(channel: NotificationChannel, value: string, field: "subject" | "body") {
  const guide = notificationChannelGuides[channel];
  const limit = field === "subject" ? guide.subjectLimit : guide.bodyLimit;

  if (!limit || value.length <= limit) {
    return value;
  }

  return value.slice(0, limit).trim();
}

