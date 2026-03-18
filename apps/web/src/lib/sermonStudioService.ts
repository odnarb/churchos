import { listSermonAssets, listSermonInputs, type SermonAssetRecord } from "./sermonStudioDb";

export interface SermonStudioOutput {
  assets: SermonAssetRecord[];
  automationSteps: string[];
  heroMetrics: Array<{ label: string; value: string }>;
  sermon: ReturnType<typeof listSermonInputs>[number];
}

export function getPrimarySermonStudioOutput(): SermonStudioOutput {
  const sermon = listSermonInputs()[0];

  if (!sermon) {
    throw new Error("No sermon inputs available.");
  }

  const assets = listSermonAssets(sermon.id);

  return {
    sermon,
    assets,
    heroMetrics: [
      { label: "Source Input", value: "1 sermon upload" },
      { label: "Outputs", value: `${assets.length} media assets` },
      { label: "Migration", value: "Near-zero" },
      { label: "Weekly Value", value: "Immediate" },
    ],
    automationSteps: [
      "Upload sermon audio or video",
      "Extract key points and scripture references",
      "Generate clips, article, devotional, and discussion guide",
      "Approve and publish from one workspace",
    ],
  };
}

export function summarizeAssetMix(assets: SermonAssetRecord[]) {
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
    clipCount: counts.clip,
    followOnCount: counts.devotional + counts.guide + counts.blog,
    publishCount: counts.summary + counts.podcast,
  };
}

