import { listSermonAssets, listSermonInputs, type SermonAssetRecord } from "./sermonStudioDb";

export interface SermonWorkflowInput {
  primaryGoal: "reach" | "discipleship" | "follow-up";
  speaker: string;
  scripture: string;
  title: string;
}

export interface SermonWorkflowAsset extends SermonAssetRecord {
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
  }));

  return {
    sermon: {
      title: input.title,
      speaker: input.speaker,
      scripture: input.scripture,
      uploadedAt: sourceSermon.uploadedAt,
    },
    assets,
    heroMetrics: [
      { label: "Source Input", value: "1 sermon upload" },
      { label: "Outputs", value: `${assets.length} media assets` },
      {
        label: "Review Queue",
        value: `${assets.filter((asset) => asset.reviewStatus === "needs-review").length} waiting`,
      },
      { label: "Primary Goal", value: goalLabel(input.primaryGoal) },
    ],
    automationSteps: [
      "Upload sermon audio or video",
      "Generate clips, article, devotional, and discussion guide",
      "Review each output against the weekly ministry goal",
      "Approve and publish from one workspace",
    ],
  };
}

export function updateWorkflowAssetStatus(
  assets: SermonWorkflowAsset[],
  assetId: string,
  reviewStatus: SermonWorkflowAsset["reviewStatus"],
) {
  return assets.map((asset) => (asset.id === assetId ? { ...asset, reviewStatus } : asset));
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
    reviewCount: assets.filter((asset) => asset.reviewStatus === "needs-review").length,
  };
}

function goalLabel(goal: SermonWorkflowInput["primaryGoal"]) {
  return goal === "reach" ? "Audience Growth" : goal === "discipleship" ? "Discipleship" : "Follow-Up";
}

