import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const {
  loadOperatorSession,
  signInOperator,
  signOutOperator,
} = vi.hoisted(() => ({
  loadOperatorSession: vi.fn(),
  signInOperator: vi.fn(),
  signOutOperator: vi.fn(),
}));

vi.mock("./lib/session", () => {
  class AuthRequestError extends Error {
    status: number;

    constructor(message: string, status: number) {
      super(message);
      this.name = "AuthRequestError";
      this.status = status;
    }
  }

  class AuthUnavailableError extends Error {
    constructor(message: string) {
      super(message);
      this.name = "AuthUnavailableError";
    }
  }

  return {
    AuthRequestError,
    AuthUnavailableError,
    canAccessRouteKind: () => true,
    defaultRouteForRole: () => "/app",
    demoOperatorAccounts: [
      {
        churchName: "Grace Community Church",
        displayName: "Brandon Admin",
        email: "admin@gracecommunity.church",
        label: "Admin",
        password: "churchos-admin",
        personId: "user-admin-1",
        role: "admin",
      },
    ],
    loadOperatorSession,
    roleLabel: (role: string) => role,
    signInOperator,
    signOutOperator,
  };
});

vi.mock("./pages/DashboardPage", () => ({
  DashboardPage: () => <div>dashboard page</div>,
}));
vi.mock("./pages/SermonStudioPage", () => ({
  SermonStudioPage: () => <div>sermon studio page</div>,
}));
vi.mock("./pages/EventPage", () => ({
  EventPage: () => <div>event page</div>,
}));
vi.mock("./pages/LandingPage", () => ({
  LandingPage: () => <div>landing page</div>,
}));
vi.mock("./pages/ServingPlanPage", () => ({
  ServingPlanPage: () => <div>serving page</div>,
}));
vi.mock("./pages/TasksPage", () => ({
  TasksPage: () => <div>tasks page</div>,
}));
vi.mock("./pages/ActivityPage", () => ({
  ActivityPage: () => <div>activity page</div>,
}));
vi.mock("./pages/CalendarPage", () => ({
  CalendarPage: () => <div>calendar page</div>,
}));
vi.mock("./pages/PeoplePage", () => ({
  PeoplePage: () => <div>people page</div>,
}));
vi.mock("./pages/TeamsPage", () => ({
  TeamsPage: () => <div>teams page</div>,
}));
vi.mock("./pages/AssignmentResponsePage", () => ({
  AssignmentResponsePage: () => <div>assignment response page</div>,
}));

import { App } from "./App";
import { AuthUnavailableError } from "./lib/session";

describe("App", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/app");
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows the sign-in gate for operator routes when there is no session", async () => {
    loadOperatorSession.mockResolvedValue(null);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Sign in to the operator portal")).toBeInTheDocument();
    });
    expect(
      screen.getByText("Use a seeded operator persona below to preview a different staff perspective."),
    ).toBeInTheDocument();
  });

  it("shows an unavailable message when the API session check fails", async () => {
    loadOperatorSession.mockRejectedValue(
      new AuthUnavailableError("The churchOS API is unavailable."),
    );
    window.history.replaceState({}, "", "/signin");

    render(<App />);

    await waitFor(() => {
      expect(
        screen.getByText("The churchOS API is unavailable. Start the API to sign in."),
      ).toBeInTheDocument();
    });
  });

  it("renders the dashboard when a session is present", async () => {
    loadOperatorSession.mockResolvedValue({
      churchName: "Grace Community Church",
      displayName: "Brandon Admin",
      email: "admin@gracecommunity.church",
      personId: "user-admin-1",
      role: "admin",
      signedInAt: new Date().toISOString(),
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("sermon studio page")).toBeInTheDocument();
    });
  });
});
