import { render, screen } from "@testing-library/react";
import React from "react";
import { vi } from "vitest";
import { describe, expect, it } from "vitest";

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

import { SermonStudioPage } from "./SermonStudioPage";

describe("SermonStudioPage", () => {
  it("renders the sermon-first wedge and generated asset pipeline", () => {
    render(<SermonStudioPage navigate={() => undefined} />);

    expect(
      screen.getByText("Upload one sermon. Leave with the whole week built."),
    ).toBeInTheDocument();
    expect(screen.getByText("Sermon Studio")).toBeInTheDocument();
    expect(screen.getByText("Small Group Guide")).toBeInTheDocument();
    expect(screen.getByText("Approval before publish")).toBeInTheDocument();
  });
});
