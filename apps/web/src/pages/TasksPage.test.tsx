import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  createNotificationDraft,
  createTask,
  loadDashboardData,
  updateTask,
} = vi.hoisted(() => ({
  createNotificationDraft: vi.fn(),
  createTask: vi.fn(),
  loadDashboardData: vi.fn(),
  updateTask: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  createNotificationDraft,
  createTask,
  loadDashboardData,
  updateTask,
}));

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

vi.mock("../components/OperatorHeader", () => ({
  OperatorHeader: ({ caption }: { caption: string }) => <div>{caption}</div>,
}));

import { TasksPage } from "./TasksPage";

const session = {
  churchName: "Grace Community Church",
  displayName: "Brandon Admin",
  email: "admin@gracecommunity.church",
  personId: "user-admin-1",
  role: "admin" as const,
  signedInAt: new Date().toISOString(),
};

describe("TasksPage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a warning when the task queue is using local demo data", async () => {
    loadDashboardData.mockResolvedValue(demoDashboardData);

    render(
      <TasksPage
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
        "The task queue is showing local demo data right now. New tasks or status changes here may not reflect the backend until the API is running again.",
      ),
    ).toBeInTheDocument();
  });

  it("does not show the warning when API-backed data is available", async () => {
    loadDashboardData.mockResolvedValue({
      ...demoDashboardData,
      source: "mock-api" as const,
    });

    render(
      <TasksPage
        navigate={() => undefined}
        onSignOut={() => undefined}
        session={session}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("Make sure no one falls through the cracks.")).toBeInTheDocument();
    });
    expect(screen.queryByText("Backend unavailable.")).not.toBeInTheDocument();
  });
});
