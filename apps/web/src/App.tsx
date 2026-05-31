import { useEffect, useState } from "react";

import { DashboardPage } from "./pages/DashboardPage";
import { EventPage } from "./pages/EventPage";
import { LandingPage } from "./pages/LandingPage";
import { ServingPlanPage } from "./pages/ServingPlanPage";
import { TasksPage } from "./pages/TasksPage";
import { ActivityPage } from "./pages/ActivityPage";
import { CalendarPage } from "./pages/CalendarPage";
import { SignInPage } from "./pages/SignInPage";
import { PeoplePage } from "./pages/PeoplePage";
import { TeamsPage } from "./pages/TeamsPage";
import { AssignmentResponsePage } from "./pages/AssignmentResponsePage";
import { AdministrationPage } from "./pages/AdministrationPage";
import { FamiliesPage } from "./pages/FamiliesPage";
import { FamilyDetailPage } from "./pages/FamilyDetailPage";
import { GroupsPage } from "./pages/GroupsPage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ServingPage } from "./pages/ServingPage";
import { TeamDetailPage } from "./pages/TeamDetailPage";
import { parseAppRoute } from "./lib/routes";
import {
  AuthUnavailableError,
  type OperatorSession,
  canAccessRouteKind,
  defaultRouteForRole,
  loadOperatorSession,
  signInOperator,
  signOutOperator,
} from "./lib/session";

function getPathname() {
  return window.location.pathname;
}

function isOperatorRoute(kind: ReturnType<typeof parseAppRoute>["kind"]) {
  return kind !== "landing" && kind !== "signin" && kind !== "assignmentResponse";
}

export function App() {
  const [pathname, setPathname] = useState(getPathname);
  const [session, setSession] = useState<OperatorSession | null | undefined>(undefined);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const route = parseAppRoute(pathname);
  const isBootstrappingSession = session === undefined;
  const isAuthorized = session ? canAccessRouteKind(session.role, route.kind) : false;

  useEffect(() => {
    const onPopState = () => {
      setPathname(getPathname());
    };

    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    void loadOperatorSession()
      .then((nextSession) => {
        if (!cancelled) {
          setSession(nextSession);
          setSessionError(null);
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setSession(null);
          setSessionError(
            error instanceof AuthUnavailableError
              ? "The churchOS API is unavailable. Start the API to sign in."
              : "Operator session check failed. Try refreshing after the API is healthy.",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (session && route.kind === "signin") {
      window.history.replaceState({}, "", "/");
      setPathname("/");
    }
  }, [route.kind, session]);

  const navigate = (nextPathname: string) => {
    if (nextPathname === pathname) {
      return;
    }

    window.history.pushState({}, "", nextPathname);
    setPathname(nextPathname);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const onSignIn = async (email: string, password: string, redirectPath: string) => {
    const nextSession = await signInOperator(email, password);
    const requestedRoute = parseAppRoute(redirectPath);
    const nextPath =
      (redirectPath === "/" || redirectPath.startsWith("/app")) &&
      canAccessRouteKind(nextSession.role, requestedRoute.kind)
        ? redirectPath
        : defaultRouteForRole(nextSession.role);

    setSession(nextSession);
    setSessionError(null);
    navigate(nextPath);
  };

  const onSignOut = async () => {
    await signOutOperator();
    setSession(null);
    setSessionError(null);
    navigate("/signin");
  };

  if (isBootstrappingSession && isOperatorRoute(route.kind)) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">
              <img alt="" src="/churchOS-logo.png" />
            </span>
            <div>
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Checking operator session…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  if (route.kind === "dashboard") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <DashboardPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "signin") {
    return (
      <SignInPage
        apiStatusMessage={sessionError}
        navigate={navigate}
        onSignIn={onSignIn}
        redirectPath="/"
      />
    );
  }

  if (route.kind === "assignmentResponse") {
    return <AssignmentResponsePage assignmentId={route.assignmentId} navigate={navigate} />;
  }

  if (route.kind === "calendar") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <CalendarPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "people") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <PeoplePage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "teams") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <TeamsPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "families") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <FamiliesPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "family") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return (
      <FamilyDetailPage
        familyId={route.familyId}
        navigate={navigate}
        onSignOut={onSignOut}
        session={session!}
      />
    );
  }

  if (route.kind === "groups") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <GroupsPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "team") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return (
      <TeamDetailPage
        navigate={navigate}
        onSignOut={onSignOut}
        session={session!}
        teamId={route.teamId}
      />
    );
  }

  if (route.kind === "event") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return (
      <EventPage
        eventId={route.eventId}
        navigate={navigate}
        onSignOut={onSignOut}
        session={session!}
      />
    );
  }

  if (route.kind === "serving") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return (
      <ServingPlanPage
        eventId={route.eventId}
        navigate={navigate}
        onSignOut={onSignOut}
        session={session!}
      />
    );
  }

  if (route.kind === "servingBoard") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <ServingPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "tasks") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <TasksPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "activity") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <ActivityPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "notifications") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <NotificationsPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "administration") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <AdministrationPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "marketplace") {
    if (!session) {
      return (
        <SignInPage
          apiStatusMessage={sessionError}
          navigate={navigate}
          onSignIn={onSignIn}
          redirectPath={pathname}
        />
      );
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <MarketplacePage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  return <LandingPage navigate={navigate} />;
}

function AccessDeniedPage({
  navigate,
  session,
}: {
  navigate: (pathname: string) => void;
  session: OperatorSession;
}) {
  return (
    <div className="app-shell">
      <div className="app-grid" />
      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Access denied</p>
            <h1 className="app-title">This workspace is outside your role.</h1>
            <p className="hero-text">
              {`${session.displayName} is signed in as ${session.role}. This prototype route gate is role-aware now, so restricted admin surfaces will send lower-privilege operators back instead of pretending they have access.`}
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => navigate("/app")} type="button">
                Go to dashboard
              </button>
              <button
                className="secondary-button"
                onClick={() => navigate(defaultRouteForRole(session.role))}
                type="button"
              >
                Go to allowed workspace
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
