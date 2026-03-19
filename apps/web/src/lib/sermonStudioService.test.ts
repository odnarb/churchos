import { describe, expect, it } from "vitest";

import {
  buildSermonStudioOutput,
  getDefaultSermonWorkflowInput,
  summarizeAssetMix,
  updateWorkflowAssetDestination,
  updateWorkflowAssetPublishStatus,
  updateWorkflowAssetReviewStatus,
} from "./sermonStudioService";

describe("sermonStudioService", () => {
  it("returns a sermon wedge output with visible weekly assets", () => {
    const output = buildSermonStudioOutput(getDefaultSermonWorkflowInput());

    expect(output.sermon.title).toContain("Kingdom");
    expect(output.assets).toHaveLength(6);
    expect(output.heroMetrics.map((item) => item.label)).toContain("Publish Queue");
  });

  it("summarizes asset mix for wedge messaging", () => {
    const output = buildSermonStudioOutput(getDefaultSermonWorkflowInput());
    const summary = summarizeAssetMix(output.assets);

    expect(summary.clipCount).toBe(1);
    expect(summary.followOnCount).toBe(3);
    expect(summary.publishCount).toBe(2);
    expect(summary.reviewCount).toBe(4);
  });

  it("updates individual asset review states", () => {
    const output = buildSermonStudioOutput(getDefaultSermonWorkflowInput());
    const updatedAssets = updateWorkflowAssetReviewStatus(
      output.assets,
      "asset-guide",
      "approved",
      "Looks ready for groups.",
    );

    expect(updatedAssets.find((asset) => asset.id === "asset-guide")?.reviewStatus).toBe("approved");
    expect(updatedAssets.find((asset) => asset.id === "asset-guide")?.auditTrail[0]?.note).toBe(
      "Looks ready for groups.",
    );
  });

  it("updates publish destination and publish state", () => {
    const output = buildSermonStudioOutput(getDefaultSermonWorkflowInput());
    const redirectedAssets = updateWorkflowAssetDestination(output.assets, "asset-podcast", "youtube");
    const publishedAssets = updateWorkflowAssetPublishStatus(
      redirectedAssets,
      "asset-podcast",
      "published",
      "Published after final review.",
    );

    expect(publishedAssets.find((asset) => asset.id === "asset-podcast")?.publishDestination).toBe("youtube");
    expect(publishedAssets.find((asset) => asset.id === "asset-podcast")?.publishStatus).toBe("published");
  });
});
