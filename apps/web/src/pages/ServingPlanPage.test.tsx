import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  createAssignment,
  createNotificationDraft,
  loadEventWorkspace,
  respondToAssignment,
  updateAssignment,
} = vi.hoisted(() => ({
  createAssignment: vi.fn(),
  createNotificationDraft: vi.fn(),
  loadEventWorkspace: vi.fn(),
  respondToAssignment: vi.fn(),
  updateAssignment: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  createAssignment,
  createNotificationDraft,
  loadEventWorkspace,
  respondToAssignment,
  updateAssignment,
}));

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

vi.mock("../components/OperatorHeader", () => ({
  OperatorHeader: ({ caption }: { caption: string }) => <div>{caption}</div>,
}));

import { ServingPlanPage } from "./ServingPlanPage";

const session = {
  churchName: "Grace Community Church",
  displayName: "Brandon Admin",
  email: "admin@gracecommunity.church",
  personId: "user-admin-1",
  role: "admin" as const,
  signedInAt: new Date().toISOString(),
};

const servingWorkspace = {
  ...demoDashboardData,
  event: demoDashboardData.events[0],
  assignmentsForEvent: demoDashboardData.assignments.filter(
    (item) => item.eventId === demoDashboardData.events[0]?.id,
  ),
  assignmentResponsesForEvent: demoDashboardData.assignmentResponses.filter(
    (item) => item.eventId === demoDashboardData.events[0]?.id,
  ),
  tasksForEvent: demoDashboardData.tasks.filter(
    (item) => item.eventId === demoDashboardData.events[0]?.id,
  ),
  team: demoDashboardData.teams.find(
    (item) => item.id === demoDashboardData.events[0]?.teamId,
  ) ?? null,
};

describe("ServingPlanPage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a warning when the serving plan is using local demo data", async () => {
    loadEventWorkspace.mockResolvedValue(servingWorkspace);

    render(
      <ServingPlanPage
        eventId={demoDashboardData.events[0]!.id}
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
        "The serving plan is showing local demo data right now. Coverage changes and reminder prep here may not reflect the backend until the API is running again.",
      ),
    ).toBeInTheDocument();
  });

  it("does not show the warning when API-backed serving data is available", async () => {
    loadEventWorkspace.mockResolvedValue({
      ...servingWorkspace,
      source: "mock-api" as const,
    });

    render(
      <ServingPlanPage
        eventId={demoDashboardData.events[0]!.id}
        navigate={() => undefined}
        onSignOut={() => undefined}
        session={session}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText(demoDashboardData.events[0]!.title)).toBeInTheDocument();
    });
    expect(screen.queryByText("Backend unavailable.")).not.toBeInTheDocument();
  });
});
