import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  createTeam,
  loadDashboardData,
  updateTeam,
} = vi.hoisted(() => ({
  createTeam: vi.fn(),
  loadDashboardData: vi.fn(),
  updateTeam: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  createTeam,
  loadDashboardData,
  updateTeam,
}));

vi.mock("../components/OperatorHeader", () => ({
  OperatorHeader: ({ caption }: { caption: string }) => <div>{caption}</div>,
}));

import { TeamsPage } from "./TeamsPage";

const session = {
  churchName: "Grace Community Church",
  displayName: "Brandon Admin",
  email: "admin@gracecommunity.church",
  personId: "user-admin-1",
  role: "admin" as const,
  signedInAt: new Date().toISOString(),
};

describe("TeamsPage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a warning when the teams workspace is using local demo data", async () => {
    loadDashboardData.mockResolvedValue(demoDashboardData);

    render(
      <TeamsPage
        navigate={() => undefined}
        onSignOut={() => undefined}
        session={session}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("Backend unavailable.")).toBeInTheDocument();
    });
    expect(
      screen.getByText(
        "The teams workspace is showing local demo data right now. New teams and ownership changes here may not reflect the backend until the API is running again.",
      ),
    ).toBeInTheDocument();
  });
});
