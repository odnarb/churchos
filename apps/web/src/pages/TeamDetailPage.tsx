import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { AppLoadingShell } from "../components/States";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";

interface TeamDetailPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
  teamId: string;
}

/** Ministry/team detail assembled from current Phase 2 lists. */
export function TeamDetailPage({ navigate, onSignOut, session, teamId }: TeamDetailPageProps) {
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
    return <AppLoadingShell caption="Loading team..." eyebrow="Team" />;
  }

  const team = data.teams.find((item) => item.id === teamId) ?? data.teams[0] ?? null;
  const events = data.events.filter((event) => event.teamId === team?.id);
  const tasks = data.tasks.filter((task) => task.teamId === team?.id && task.status !== "done");
  const members = data.people.filter((person) => person.teamIds.includes(team?.id ?? ""));
  const assignments = data.assignments.filter((assignment) =>
    events.some((event) => event.id === assignment.eventId),
  );
  const coverage = assignments.length === 0
    ? 100
    : Math.round((assignments.filter((item) => item.status !== "unfilled").length / assignments.length) * 100);

  return (
    <div className="app-shell">
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Team Detail"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The team detail is showing local demo data right now." />
        ) : null}
        <AppLink className="inline-link" href="/app/people/groups" navigate={navigate}>
          Back to groups
        </AppLink>
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Team Detail</p>
            <h1 className="app-title">{team?.name ?? "Team not found"}</h1>
            <p className="hero-text">Ownership, coverage, care, and event pressure for this ministry lane.</p>
          </div>
        </section>
        <section className="metric-grid">
          <article className="metric-card neutral"><span>Members</span><strong>{members.length}</strong></article>
          <article className="metric-card cool"><span>Upcoming events</span><strong>{events.length}</strong></article>
          <article className="metric-card warm"><span>Coverage</span><strong>{coverage}%</strong></article>
          <article className="metric-card green"><span>Open care</span><strong>{tasks.length}</strong></article>
        </section>
        <section className="detail-grid">
          <article className="detail-panel">
            <h2>Upcoming events</h2>
            <div className="stack">{events.map((event) => <p key={event.id}>{event.title}</p>)}</div>
          </article>
          <article className="detail-panel">
            <h2>Open care actions</h2>
            <div className="stack">{tasks.map((task) => <p key={task.id}>{task.title}</p>)}</div>
          </article>
          <article className="detail-panel detail-panel-wide">
            <h2>Members</h2>
            <div className="card-grid compact">{members.map((member) => <p className="surface-card" key={member.id}>{member.name}</p>)}</div>
          </article>
        </section>
      </main>
    </div>
  );
}
