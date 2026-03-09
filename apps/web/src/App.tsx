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
import { parseAppRoute } from "./lib/routes";
import {
  canAccessRouteKind,
  clearOperatorSession,
  createOperatorSession,
  defaultRouteForRole,
  loadOperatorSession,
  operatorSessionStorageKey,
  persistOperatorSession,
} from "./lib/session";

function getPathname() {
  return window.location.pathname;
}

function isOperatorRoute(kind: ReturnType<typeof parseAppRoute>["kind"]) {
  return kind !== "landing" && kind !== "signin" && kind !== "assignmentResponse";
}

export function App() {
  const [pathname, setPathname] = useState(getPathname);
  const [session, setSession] = useState(loadOperatorSession);
  const route = parseAppRoute(pathname);
  const shouldShowSignIn = !session && isOperatorRoute(route.kind);
  const isAuthorized = session ? canAccessRouteKind(session.role, route.kind) : true;

  useEffect(() => {
    const onPopState = () => {
      setPathname(getPathname());
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === operatorSessionStorageKey) {
        setSession(loadOperatorSession());
      }
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (session && route.kind === "signin") {
      window.history.replaceState({}, "", "/app");
      setPathname("/app");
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

  const onSignIn = (email: string, redirectPath: string) => {
    const nextSession = createOperatorSession(email);
    const requestedRoute = parseAppRoute(redirectPath);
    const nextPath =
      redirectPath.startsWith("/app") && canAccessRouteKind(nextSession.role, requestedRoute.kind)
        ? redirectPath
        : defaultRouteForRole(nextSession.role);

    persistOperatorSession(nextSession);
    setSession(nextSession);
    navigate(nextPath);
  };

  const onSignOut = () => {
    clearOperatorSession();
    setSession(null);
    navigate("/signin");
  };

  if (route.kind === "dashboard") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <DashboardPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "signin") {
    return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath="/app" />;
  }

  if (route.kind === "assignmentResponse") {
    return <AssignmentResponsePage assignmentId={route.assignmentId} navigate={navigate} />;
  }

  if (route.kind === "calendar") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <CalendarPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "people") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <PeoplePage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "teams") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <TeamsPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "event") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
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
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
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

  if (route.kind === "tasks") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <TasksPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "activity") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    if (!isAuthorized) {
      return <AccessDeniedPage navigate={navigate} session={session!} />;
    }

    return <ActivityPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  return <LandingPage navigate={navigate} />;
}

function AccessDeniedPage({
  navigate,
  session,
}: {
  navigate: (pathname: string) => void;
  session: NonNullable<ReturnType<typeof loadOperatorSession>>;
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
