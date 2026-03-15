import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { demoDashboardData } from "../lib/demoData";

const {
  createEvent,
  loadDashboardData,
} = vi.hoisted(() => ({
  createEvent: vi.fn(),
  loadDashboardData: vi.fn(),
}));

vi.mock("../lib/api", () => ({
  createEvent,
  loadDashboardData,
}));

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

vi.mock("../components/OperatorHeader", () => ({
  OperatorHeader: ({ caption }: { caption: string }) => <div>{caption}</div>,
}));

import { CalendarPage } from "./CalendarPage";

const session = {
  churchName: "Grace Community Church",
  displayName: "Brandon Admin",
  email: "admin@gracecommunity.church",
  personId: "user-admin-1",
  role: "admin" as const,
  signedInAt: new Date().toISOString(),
};

describe("CalendarPage", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows a warning when the calendar is using local demo data", async () => {
    loadDashboardData.mockResolvedValue(demoDashboardData);

    render(
      <CalendarPage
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
        "The calendar is showing local demo data right now. New events and schedule changes here may not reflect the backend until the API is running again.",
      ),
    ).toBeInTheDocument();
  });

  it("does not show the warning when API-backed calendar data is available", async () => {
    loadDashboardData.mockResolvedValue({
      ...demoDashboardData,
      source: "mock-api" as const,
    });

    render(
      <CalendarPage
        navigate={() => undefined}
        onSignOut={() => undefined}
        session={session}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("See the week as time, not just work objects.")).toBeInTheDocument();
    });
    expect(screen.queryByText("Backend unavailable.")).not.toBeInTheDocument();
  });
});
