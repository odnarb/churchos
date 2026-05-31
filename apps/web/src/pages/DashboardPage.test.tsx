import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  createTask,
  loadDashboardData,
  updateAssignment,
} = vi.hoisted(() => ({
  createTask: vi.fn(),
  loadDashboardData: vi.fn(),
  updateAssignment: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  createTask,
  loadDashboardData,
  updateAssignment,
}));

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

vi.mock("../components/OperatorHeader", () => ({
  OperatorHeader: ({ caption }: { caption: string }) => <div>{caption}</div>,
}));

import { DashboardPage } from "./DashboardPage";

const session = {
  churchName: "Grace Community Church",
  displayName: "Brandon Admin",
  email: "admin@gracecommunity.church",
  personId: "user-admin-1",
  role: "admin" as const,
  signedInAt: new Date().toISOString(),
};

describe("DashboardPage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a warning when the dashboard is using local demo data", async () => {
    loadDashboardData.mockResolvedValue(demoDashboardData);

    render(
      <DashboardPage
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
        "The operator dashboard is showing local demo data right now. Changes here may not reflect the real API until the backend is running again.",
      ),
    ).toBeInTheDocument();
  });

  it("does not show the degraded-state warning when the API data is available", async () => {
    loadDashboardData.mockResolvedValue({
      ...demoDashboardData,
      source: "mock-api" as const,
    });

    render(
      <DashboardPage
        navigate={() => undefined}
        onSignOut={() => undefined}
        session={session}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("Here's what's happening this week — and who could use a little extra care.")).toBeInTheDocument();
    });
    expect(screen.queryByText("Backend unavailable.")).not.toBeInTheDocument();
  });
});
