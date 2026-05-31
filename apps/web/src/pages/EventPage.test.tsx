import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  loadEventWorkspace,
  updateEvent,
} = vi.hoisted(() => ({
  loadEventWorkspace: vi.fn(),
  updateEvent: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  loadEventWorkspace,
  updateEvent,
}));

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

vi.mock("../components/OperatorHeader", () => ({
  OperatorHeader: ({ caption }: { caption: string }) => <div>{caption}</div>,
}));

import { EventPage } from "./EventPage";

const session = {
  churchName: "Grace Community Church",
  displayName: "Brandon Admin",
  email: "admin@gracecommunity.church",
  personId: "user-admin-1",
  role: "admin" as const,
  signedInAt: new Date().toISOString(),
};

const eventWorkspace = {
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

describe("EventPage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a warning when the event detail is using local demo data", async () => {
    loadEventWorkspace.mockResolvedValue(eventWorkspace);

    render(
      <EventPage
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
        "The event detail is showing local demo data right now. Schedule edits and related follow-up here may not reflect the backend until the API is running again.",
      ),
    ).toBeInTheDocument();
  });
});
