import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { AppLoadingShell } from "../components/States";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import { personDisplayLabel } from "../lib/people";
import type { OperatorSession } from "../lib/session";
import { LuCircleAlert, LuCircleCheck, LuPlus } from "react-icons/lu";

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
    return <AppLoadingShell caption="Loading serving board..." eyebrow="Serving" />;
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
        <section className="page-heading">
          <div>
            <h1 className="app-title">Serving</h1>
            <p className="hero-text">One tap to confirm. Gaps stay highlighted until filled.</p>
          </div>
          <button className="primary-button compact-button" type="button">
            <LuPlus aria-hidden="true" />
            New serving plan
          </button>
        </section>
        <section className="serving-plan-list">
          <div className="serving-board-list">
            {data.events.map((event) => (
              <article className="serving-plan-card" key={event.id}>
                <div className="serving-plan-head">
                  <div>
                    <h2>{event.title}</h2>
                    <p>{event.location}</p>
                  </div>
                  {data.assignments.filter((assignment) => assignment.eventId === event.id && assignment.status === "unfilled").length > 0 ? (
                    <span className="status-pill warm">
                      <LuCircleAlert aria-hidden="true" />
                      {data.assignments.filter((assignment) => assignment.eventId === event.id && assignment.status === "unfilled").length} unfilled
                    </span>
                  ) : (
                    <span className="status-pill green">Fully staffed</span>
                  )}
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
                          {assignment.status !== "unfilled" ? <LuCircleCheck aria-hidden="true" /> : null}
                          {assignment.status}
                        </span>
                        {assignment.status === "unfilled" ? (
                          <AppLink className="inline-link" href={`/app/serving/${event.id}`} navigate={navigate}>
                            Assign
                          </AppLink>
                        ) : null}
                      </div>
                    ))}
                </div>
                <div className="card-link-row serving-plan-actions">
                  <AppLink className="section-link" href={`/app/events/${event.id}`} navigate={navigate}>
                    Open event
                  </AppLink>
                  <AppLink className="section-link" href={`/app/serving/${event.id}`} navigate={navigate}>
                    Serving plan
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
