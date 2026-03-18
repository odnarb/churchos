import { listSermonAssets, listSermonInputs, type SermonAssetRecord } from "./sermonStudioDb";

export type SermonPublishDestination = "email" | "podcast" | "social" | "website" | "youtube";

export interface SermonWorkflowInput {
  primaryGoal: "reach" | "discipleship" | "follow-up";
  speaker: string;
  scripture: string;
  title: string;
}

export interface SermonWorkflowAsset extends SermonAssetRecord {
  publishDestination: SermonPublishDestination;
  publishStatus: "approved" | "draft" | "published" | "scheduled";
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

export function updateWorkflowAssetReviewStatus(
  assets: SermonWorkflowAsset[],
  assetId: string,
  reviewStatus: SermonWorkflowAsset["reviewStatus"],
) {
  return assets.map((asset) =>
    asset.id === assetId
      ? {
          ...asset,
          reviewStatus,
          publishStatus:
            reviewStatus === "needs-review" && asset.publishStatus !== "published"
              ? "draft"
              : asset.publishStatus,
        }
      : asset,
  );
}

export function updateWorkflowAssetDestination(
  assets: SermonWorkflowAsset[],
  assetId: string,
  publishDestination: SermonPublishDestination,
) {
  return assets.map((asset) => (asset.id === assetId ? { ...asset, publishDestination } : asset));
}

export function updateWorkflowAssetPublishStatus(
  assets: SermonWorkflowAsset[],
  assetId: string,
  publishStatus: SermonWorkflowAsset["publishStatus"],
) {
  return assets.map((asset) =>
    asset.id === assetId
      ? {
          ...asset,
          publishStatus,
          reviewStatus: publishStatus === "draft" ? asset.reviewStatus : "approved",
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

function goalLabel(goal: SermonWorkflowInput["primaryGoal"]) {
  return goal === "reach" ? "Audience Growth" : goal === "discipleship" ? "Discipleship" : "Follow-Up";
}

