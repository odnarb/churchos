import { useEffect, useState } from "react";

import { DashboardPage } from "./pages/DashboardPage";
import { EventPage } from "./pages/EventPage";
import { LandingPage } from "./pages/LandingPage";
import { ServingPlanPage } from "./pages/ServingPlanPage";
import { TasksPage } from "./pages/TasksPage";
import { ActivityPage } from "./pages/ActivityPage";
import { CalendarPage } from "./pages/CalendarPage";
import { SignInPage } from "./pages/SignInPage";
import { parseAppRoute } from "./lib/routes";

function getPathname() {
  return window.location.pathname;
}

export function App() {
  const [pathname, setPathname] = useState(getPathname);
  const route = parseAppRoute(pathname);

  useEffect(() => {
    const onPopState = () => {
      setPathname(getPathname());
    };

    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const navigate = (nextPathname: string) => {
    if (nextPathname === pathname) {
      return;
    }

    window.history.pushState({}, "", nextPathname);
    setPathname(nextPathname);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (route.kind === "dashboard") {
    return <DashboardPage navigate={navigate} />;
  }

  if (route.kind === "signin") {
    return <SignInPage navigate={navigate} />;
  }

  if (route.kind === "calendar") {
    return <CalendarPage navigate={navigate} />;
  }

  if (route.kind === "event") {
    return <EventPage eventId={route.eventId} navigate={navigate} />;
  }

  if (route.kind === "serving") {
    return <ServingPlanPage eventId={route.eventId} navigate={navigate} />;
  }

  if (route.kind === "tasks") {
    return <TasksPage navigate={navigate} />;
  }

  if (route.kind === "activity") {
    return <ActivityPage navigate={navigate} />;
  }

  return <LandingPage navigate={navigate} />;
}
