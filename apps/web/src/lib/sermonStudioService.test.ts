import { describe, expect, it } from "vitest";

import { getPrimarySermonStudioOutput, summarizeAssetMix } from "./sermonStudioService";

describe("sermonStudioService", () => {
  it("returns a sermon wedge output with visible weekly assets", () => {
    const output = getPrimarySermonStudioOutput();

    expect(output.sermon.title).toContain("Kingdom");
    expect(output.assets).toHaveLength(6);
    expect(output.heroMetrics.map((item) => item.label)).toContain("Migration");
  });

  it("summarizes asset mix for wedge messaging", () => {
    const output = getPrimarySermonStudioOutput();
    const summary = summarizeAssetMix(output.assets);

    expect(summary.clipCount).toBe(1);
    expect(summary.followOnCount).toBe(3);
    expect(summary.publishCount).toBe(2);
  });
});

