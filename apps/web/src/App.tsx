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
  type OperatorSession,
  AuthRequestError,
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
  const route = parseAppRoute(pathname);
  const isBootstrappingSession = session === undefined;
  const shouldShowSignIn = session === null && isOperatorRoute(route.kind);
  const isAuthorized = session ? canAccessRouteKind(session.role, route.kind) : true;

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
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSession(null);
        }
      });

    return () => {
      cancelled = true;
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

  const onSignIn = async (email: string, password: string, redirectPath: string) => {
    const nextSession = await signInOperator(email, password);
    const requestedRoute = parseAppRoute(redirectPath);
    const nextPath =
      redirectPath.startsWith("/app") && canAccessRouteKind(nextSession.role, requestedRoute.kind)
        ? redirectPath
        : defaultRouteForRole(nextSession.role);

    setSession(nextSession);
    navigate(nextPath);
  };

  const onSignOut = async () => {
    try {
      await signOutOperator();
    } catch (error) {
      if (!(error instanceof AuthRequestError && error.status === 401)) {
        throw error;
      }
    }

    setSession(null);
    navigate("/signin");
  };

  if (isBootstrappingSession && isOperatorRoute(route.kind)) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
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
