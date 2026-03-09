import { useEffect, useState } from "react";

import { DashboardPage } from "./pages/DashboardPage";
import { LandingPage } from "./pages/LandingPage";

function getPathname() {
  return window.location.pathname;
}

export function App() {
  const [pathname, setPathname] = useState(getPathname);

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

  if (pathname.startsWith("/app")) {
    return <DashboardPage navigate={navigate} />;
  }

  return <LandingPage navigate={navigate} />;
}
