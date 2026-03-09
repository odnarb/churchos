import { useEffect, useState } from "react";

import type { Assignment } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { loadEventWorkspace, type EventWorkspaceData } from "../lib/api";

interface ServingPlanPageProps {
  eventId: string;
  navigate: (pathname: string) => void;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function ServingPlanPage({ eventId, navigate }: ServingPlanPageProps) {
  const [data, setData] = useState<EventWorkspaceData | null>(null);

  useEffect(() => {
    let cancelled = false;

    void loadEventWorkspace(eventId).then((nextData) => {
      if (!cancelled) {
        setData(nextData);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [eventId]);

  if (!data) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
            <div>
              <p className="eyebrow">Serving plan</p>
              <p className="brand-caption">Loading staffing context…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  if (!data.event) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <main className="app-layout">
          <section className="detail-hero">
            <div className="detail-heading">
              <p className="section-label">Not found</p>
              <h1 className="app-title">Serving plan not found</h1>
              <p className="hero-text">
                There is no matching event in the current dataset for this serving plan.
              </p>
              <div className="hero-actions">
                <AppLink className="primary-button" href="/app" navigate={navigate}>
                  Return to dashboard
                </AppLink>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const gapCount = data.assignmentsForEvent.filter((item) => item.status === "unfilled").length;

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <header className="app-topbar">
        <div className="brand-block">
          <span className="brand-mark">CO</span>
          <div>
            <p className="eyebrow">Serving Plan</p>
            <p className="brand-caption">
              {data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
            </p>
          </div>
        </div>

        <div className="topbar-actions">
          <AppLink className="ghost-link" href="/app" navigate={navigate}>
            Back to dashboard
          </AppLink>
          <AppLink className="ghost-link" href="/app/calendar" navigate={navigate}>
            Calendar
          </AppLink>
          <AppLink className="ghost-link" href="/app/tasks" navigate={navigate}>
            Tasks
          </AppLink>
          <AppLink
            className="ghost-link"
            href={`/app/events/${data.event.id}`}
            navigate={navigate}
          >
            Open event detail
          </AppLink>
        </div>
      </header>

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Serving coverage</p>
            <h1 className="app-title">{data.event.title}</h1>
            <p className="hero-text">
              Review role coverage, expose the gaps, and make the next staffing move without
              hunting through texts or spreadsheets.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Event time" value={formatDate(data.event.startsAt)} />
            <DetailStat label="Location" value={data.event.location} />
            <DetailStat label="Team" value={data.team?.name ?? "General"} />
            <DetailStat label="Coverage gaps" value={String(gapCount)} />
          </div>
        </section>

        <section className="detail-grid">
          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Assignments</p>
                <h2>Role-by-role coverage</h2>
              </div>
              <span className="ghost-chip">
                {data.assignmentsForEvent.length} roles in this plan
              </span>
            </div>

            <div className="serving-grid">
              {data.assignmentsForEvent.map((assignment) => (
                <AssignmentCard key={assignment.id} assignment={assignment} />
              ))}
            </div>
          </article>

          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Operator Focus</p>
                <h2>What needs attention first</h2>
              </div>
            </div>

            <ul className="detail-list">
              <li>{gapCount} role(s) currently unfilled</li>
              <li>Confirmed roles can stay out of the scramble</li>
              <li>Pending and unfilled roles are the real operational risk</li>
              <li>Next useful step: notification and confirmation actions</li>
            </ul>
          </article>

          <article className="detail-panel detail-panel-contrast">
            <div className="panel-head">
              <div>
                <p className="section-label">Next Build</p>
                <h2>Execution actions</h2>
              </div>
            </div>
            <p className="detail-copy">
              The current serving plan is read-only. The next implementation slice should let an
              operator assign or reassign a role and trigger a confirmation workflow.
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}

function AssignmentCard({ assignment }: { assignment: Assignment }) {
  const label =
    assignment.status === "confirmed"
      ? "Confirmed"
      : assignment.status === "pending"
        ? "Pending"
        : "Needs coverage";

  return (
    <article className="assignment-card">
      <div className="assignment-card-head">
        <h3>{assignment.roleName}</h3>
        <span
          className={`status-pill ${
            assignment.status === "unfilled"
              ? "warm"
              : assignment.status === "confirmed"
                ? "cool"
                : "neutral"
          }`}
        >
          {label}
        </span>
      </div>
      <p>{assignment.assigneeUserId ?? "No assignee yet"}</p>
      <div className="assignment-actions">
        <span className="ghost-chip">Reassign</span>
        <span className="ghost-chip">Notify</span>
      </div>
    </article>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <article className="detail-stat">
      <p className="section-label">{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
