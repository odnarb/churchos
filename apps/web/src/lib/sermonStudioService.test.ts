import { describe, expect, it } from "vitest";

import {
  buildSermonStudioOutput,
  getDefaultSermonWorkflowInput,
  summarizeAssetMix,
  updateWorkflowAssetStatus,
} from "./sermonStudioService";

describe("sermonStudioService", () => {
  it("returns a sermon wedge output with visible weekly assets", () => {
    const output = buildSermonStudioOutput(getDefaultSermonWorkflowInput());

    expect(output.sermon.title).toContain("Kingdom");
    expect(output.assets).toHaveLength(6);
    expect(output.heroMetrics.map((item) => item.label)).toContain("Review Queue");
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
    const updatedAssets = updateWorkflowAssetStatus(output.assets, "asset-guide", "approved");

    expect(updatedAssets.find((asset) => asset.id === "asset-guide")?.reviewStatus).toBe("approved");
  });
});
