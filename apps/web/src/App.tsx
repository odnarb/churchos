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
import { parseAppRoute } from "./lib/routes";
import {
  clearOperatorSession,
  createOperatorSession,
  loadOperatorSession,
  operatorSessionStorageKey,
  persistOperatorSession,
} from "./lib/session";

function getPathname() {
  return window.location.pathname;
}

function isOperatorRoute(kind: ReturnType<typeof parseAppRoute>["kind"]) {
  return kind !== "landing" && kind !== "signin";
}

export function App() {
  const [pathname, setPathname] = useState(getPathname);
  const [session, setSession] = useState(loadOperatorSession);
  const route = parseAppRoute(pathname);
  const shouldShowSignIn = !session && isOperatorRoute(route.kind);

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
    const nextPath = redirectPath.startsWith("/app") ? redirectPath : "/app";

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

    return <DashboardPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "signin") {
    return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath="/app" />;
  }

  if (route.kind === "calendar") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    return <CalendarPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "people") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    return <PeoplePage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "teams") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    return <TeamsPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "event") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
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

    return <TasksPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  if (route.kind === "activity") {
    if (shouldShowSignIn) {
      return <SignInPage navigate={navigate} onSignIn={onSignIn} redirectPath={pathname} />;
    }

    return <ActivityPage navigate={navigate} onSignOut={onSignOut} session={session!} />;
  }

  return <LandingPage navigate={navigate} />;
}
