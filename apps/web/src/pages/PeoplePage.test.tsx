import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  createPerson,
  loadDashboardData,
  updatePerson,
} = vi.hoisted(() => ({
  createPerson: vi.fn(),
  loadDashboardData: vi.fn(),
  updatePerson: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  createPerson,
  loadDashboardData,
  updatePerson,
}));

vi.mock("../components/OperatorHeader", () => ({
  OperatorHeader: ({ caption }: { caption: string }) => <div>{caption}</div>,
}));

import { PeoplePage } from "./PeoplePage";

const session = {
  churchName: "Grace Community Church",
  displayName: "Brandon Admin",
  email: "admin@gracecommunity.church",
  personId: "user-admin-1",
  role: "admin" as const,
  signedInAt: new Date().toISOString(),
};

describe("PeoplePage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a warning when the people directory is using local demo data", async () => {
    loadDashboardData.mockResolvedValue(demoDashboardData);

    render(
      <PeoplePage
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
        "The people directory is showing local demo data right now. New people and profile changes here may not reflect the backend until the API is running again.",
      ),
    ).toBeInTheDocument();
  });
});
