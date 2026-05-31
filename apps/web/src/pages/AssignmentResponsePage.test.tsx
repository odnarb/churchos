import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  loadPublicAssignmentResponseWorkspace,
  respondToAssignmentPublic,
} = vi.hoisted(() => ({
  loadPublicAssignmentResponseWorkspace: vi.fn(),
  respondToAssignmentPublic: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  loadPublicAssignmentResponseWorkspace,
  respondToAssignmentPublic,
}));

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

import { AssignmentResponsePage } from "./AssignmentResponsePage";

const assignment = demoDashboardData.assignments.find(
  (item) => item.assigneeUserId !== null,
)!;
const event = demoDashboardData.events.find((item) => item.id === assignment.eventId)!;

describe("AssignmentResponsePage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a trust cue before a volunteer responds", async () => {
    loadPublicAssignmentResponseWorkspace.mockResolvedValue({
      assignment: {
        ...assignment,
        status: "pending",
      },
      assignee: demoDashboardData.people.find(
        (item) => item.id === assignment.assigneeUserId,
      )!,
      event,
      latestResponse: null,
      team: demoDashboardData.teams.find((item) => item.id === event.teamId) ?? null,
    });

    render(
      <AssignmentResponsePage
        assignmentId={assignment.id}
        navigate={() => undefined}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("churchOS Volunteer Reply")).toBeInTheDocument();
    });
    expect(
      screen.getByText(
        "Your reply updates the churchOS operator view for Grace Community Church. If anything looks wrong, contact your ministry leader before responding.",
      ),
    ).toBeInTheDocument();
  });
});
