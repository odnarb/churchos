import { listSermonAssets, listSermonInputs, type SermonAssetRecord } from "./sermonStudioDb";

export type SermonPublishDestination = "email" | "podcast" | "social" | "website" | "youtube";

export interface SermonWorkflowInput {
  primaryGoal: "reach" | "discipleship" | "follow-up";
  speaker: string;
  scripture: string;
  title: string;
}

export interface SermonAssetAuditEntry {
  action: string;
  actor: string;
  at: string;
  note: string | null;
}

export interface SermonWorkflowAsset extends SermonAssetRecord {
  auditTrail: SermonAssetAuditEntry[];
  publishDestination: SermonPublishDestination;
  publishStatus: "approved" | "draft" | "published" | "scheduled";
  reviewNote: string | null;
  reviewStatus: "approved" | "needs-review";
}

export interface SermonStudioOutput {
  assets: SermonWorkflowAsset[];
  automationSteps: string[];
  heroMetrics: Array<{ label: string; value: string }>;
  sermon: {
    speaker: string;
    scripture: string;
    title: string;
    uploadedAt: string;
  };
}

const destinationByAssetType: Record<SermonAssetRecord["type"], SermonPublishDestination> = {
  summary: "website",
  clip: "social",
  guide: "email",
  devotional: "email",
  blog: "website",
  podcast: "podcast",
};

export function getDefaultSermonWorkflowInput(): SermonWorkflowInput {
  const sermon = listSermonInputs()[0];

  if (!sermon) {
    throw new Error("No sermon inputs available.");
  }

  return {
    title: sermon.title,
    speaker: sermon.speaker,
    scripture: sermon.scripture,
    primaryGoal: "reach",
  };
}

export function buildSermonStudioOutput(input: SermonWorkflowInput): SermonStudioOutput {
  const baseSermon = listSermonInputs()[0];
  const sourceSermon = baseSermon ?? {
    id: "sermon-local",
    uploadedAt: new Date().toISOString(),
  };
  const goalLine =
    input.primaryGoal === "reach"
      ? "Push the message into social and discoverability surfaces."
      : input.primaryGoal === "discipleship"
        ? "Extend the teaching into groups and weekday formation."
        : "Make the next-step follow-up obvious for the church team.";

  const assets = listSermonAssets(sourceSermon.id).map<SermonWorkflowAsset>((asset, index) => ({
    ...asset,
    body: `${asset.body} Built from ${input.title} by ${input.speaker}. ${goalLine}`,
    reviewStatus: index < 2 ? "approved" : "needs-review",
    publishStatus: index < 1 ? "scheduled" : "draft",
    publishDestination: destinationByAssetType[asset.type],
    reviewNote: null,
    auditTrail: [
      createAuditEntry("generated", "Sermon Studio", "Initial output generated from sermon.", new Date().toISOString()),
    ],
  }));

  return {
    sermon: {
      title: input.title,
      speaker: input.speaker,
      scripture: input.scripture,
      uploadedAt: sourceSermon.uploadedAt,
    },
    assets,
    heroMetrics: buildHeroMetrics(assets, input.primaryGoal),
    automationSteps: [
      "Upload sermon audio or video",
      "Generate clips, article, devotional, and discussion guide",
      "Review each output against the weekly ministry goal",
      "Approve, schedule, and publish by destination",
    ],
  };
}

export function buildDestinationPreview(asset: SermonWorkflowAsset) {
  const destinationLabel =
    asset.publishDestination === "social"
      ? "Social clip card"
      : asset.publishDestination === "youtube"
        ? "YouTube package"
        : asset.publishDestination === "podcast"
          ? "Podcast episode"
          : asset.publishDestination === "email"
            ? "Email handoff"
            : "Website article";

  return {
    heading: destinationLabel,
    body:
      asset.publishDestination === "social"
        ? "Short headline, tight caption, and link-back CTA."
        : asset.publishDestination === "youtube"
          ? "Title, description framing, and chapter-ready summary."
          : asset.publishDestination === "podcast"
            ? "Episode framing, summary copy, and distribution notes."
            : asset.publishDestination === "email"
              ? "Subject line plus a clear reader handoff into the sermon."
              : "Site-ready article block with archive and replay positioning.",
  };
}

export function updateWorkflowAssetReviewStatus(
  assets: SermonWorkflowAsset[],
  assetId: string,
  reviewStatus: SermonWorkflowAsset["reviewStatus"],
  note: string,
) {
  return assets.map((asset) =>
    asset.id === assetId
      ? {
          ...asset,
          reviewStatus,
          reviewNote: note.trim() || null,
          publishStatus:
            reviewStatus === "needs-review" && asset.publishStatus !== "published"
              ? "draft"
              : asset.publishStatus,
          auditTrail: [
            createAuditEntry(
              reviewStatus === "approved" ? "approved" : "sent back for changes",
              "Operator",
              note,
            ),
            ...asset.auditTrail,
          ],
        }
      : asset,
  );
}

export function updateWorkflowAssetDestination(
  assets: SermonWorkflowAsset[],
  assetId: string,
  publishDestination: SermonPublishDestination,
) {
  return assets.map((asset) =>
    asset.id === assetId
      ? {
          ...asset,
          publishDestination,
          auditTrail: [
            createAuditEntry("changed destination", "Operator", publishDestination),
            ...asset.auditTrail,
          ],
        }
      : asset,
  );
}

export function updateWorkflowAssetPublishStatus(
  assets: SermonWorkflowAsset[],
  assetId: string,
  publishStatus: SermonWorkflowAsset["publishStatus"],
  note: string,
) {
  return assets.map((asset) =>
    asset.id === assetId
      ? {
          ...asset,
          publishStatus,
          reviewStatus: publishStatus === "draft" ? asset.reviewStatus : "approved",
          reviewNote: note.trim() || asset.reviewNote,
          auditTrail: [
            createAuditEntry(
              publishStatus === "scheduled" ? "scheduled" : publishStatus,
              "Operator",
              note,
            ),
            ...asset.auditTrail,
          ],
        }
      : asset,
  );
}

export function summarizeAssetMix(assets: SermonWorkflowAsset[]) {
  const counts = assets.reduce<Record<SermonAssetRecord["type"], number>>(
    (accumulator, asset) => {
      accumulator[asset.type] += 1;
      return accumulator;
    },
    {
      summary: 0,
      clip: 0,
      guide: 0,
      devotional: 0,
      blog: 0,
      podcast: 0,
    },
  );

  return {
    approvedCount: assets.filter((asset) => asset.reviewStatus === "approved").length,
    clipCount: counts.clip,
    followOnCount: counts.devotional + counts.guide + counts.blog,
    publishCount: counts.summary + counts.podcast,
    publishedCount: assets.filter((asset) => asset.publishStatus === "published").length,
    reviewCount: assets.filter((asset) => asset.reviewStatus === "needs-review").length,
    scheduledCount: assets.filter((asset) => asset.publishStatus === "scheduled").length,
  };
}

function buildHeroMetrics(
  assets: SermonWorkflowAsset[],
  goal: SermonWorkflowInput["primaryGoal"],
) {
  return [
    { label: "Source Input", value: "1 sermon upload" },
    { label: "Outputs", value: `${assets.length} media assets` },
    {
      label: "Review Queue",
      value: `${assets.filter((asset) => asset.reviewStatus === "needs-review").length} waiting`,
    },
    {
      label: "Publish Queue",
      value: `${assets.filter((asset) => asset.publishStatus === "scheduled").length} scheduled`,
    },
    { label: "Primary Goal", value: goalLabel(goal) },
  ];
}

function createAuditEntry(action: string, actor: string, note: string, at = new Date().toISOString()): SermonAssetAuditEntry {
  return {
    action,
    actor,
    at,
    note: note.trim().length > 0 ? note.trim() : null,
  };
}

function goalLabel(goal: SermonWorkflowInput["primaryGoal"]) {
  return goal === "reach" ? "Audience Growth" : goal === "discipleship" ? "Discipleship" : "Follow-Up";
}

