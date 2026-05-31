import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import { personDisplayLabel } from "../lib/people";
import type { OperatorSession } from "../lib/session";

interface ServingPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

/** Serving overview for role coverage across upcoming events. */
export function ServingPage({ navigate, onSignOut, session }: ServingPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    let cancelled = false;
    void loadDashboardData().then((nextData) => {
      if (!cancelled) setData(nextData);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!data) {
    return <div className="app-shell"><header className="app-topbar">Loading serving…</header></div>;
  }

  const openRoles = data.assignments.filter((assignment) => assignment.status === "unfilled").length;

  return (
    <div className="app-shell">
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Serving"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="Serving is showing local demo data right now." />
        ) : null}
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Serving</p>
            <h1 className="app-title">Fill volunteer roles before Sunday pressure hits.</h1>
            <p className="hero-text">Coverage, status, and response context for upcoming events.</p>
          </div>
          <span className="status-pill warm">{openRoles} open roles</span>
        </section>
        <section className="dashboard-panel">
          <div className="serving-board-list">
            {data.events.map((event) => (
              <article className="event-card" key={event.id}>
                <div className="event-card-head">
                  <div>
                    <h3>{event.title}</h3>
                    <p>{event.location}</p>
                  </div>
                  <AppLink className="inline-link" href={`/app/events/${event.id}`} navigate={navigate}>
                    Open
                  </AppLink>
                </div>
                <div className="serving-role-list">
                  {data.assignments
                    .filter((assignment) => assignment.eventId === event.id)
                    .map((assignment) => (
                      <div className="serving-role-row" key={assignment.id}>
                        <div>
                          <strong>{assignment.roleName}</strong>
                          <p>{personDisplayLabel(data.people, assignment.assigneeUserId)}</p>
                        </div>
                        <span className={`status-pill ${assignment.status === "unfilled" ? "warm" : "green"}`}>
                          {assignment.status}
                        </span>
                      </div>
                    ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
