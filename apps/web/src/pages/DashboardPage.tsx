import { useEffect, useState } from "react";

import type { Assignment, Event, Task, Team } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { loadDashboardData } from "../lib/api";
import type { ActivityItem, DashboardData } from "../lib/demoData";

interface DashboardPageProps {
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

function findAssignmentsForEvent(eventId: string, assignments: Assignment[]) {
  return assignments.filter((item) => item.eventId === eventId);
}

function eventGapCount(eventId: string, assignments: Assignment[]) {
  return findAssignmentsForEvent(eventId, assignments).filter(
    (item) => item.status === "unfilled",
  ).length;
}

function dueTaskCount(tasks: Task[]) {
  return tasks.filter((item) => item.status !== "done").length;
}

function coverageGapCount(assignments: Assignment[]) {
  return assignments.filter((item) => item.status === "unfilled").length;
}

export function DashboardPage({ navigate }: DashboardPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    let cancelled = false;

    void loadDashboardData().then((nextData) => {
      if (!cancelled) {
        setData(nextData);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!data) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
            <div>
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Loading the command center…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const gapCount = coverageGapCount(data.assignments);
  const openTaskCount = dueTaskCount(data.tasks);
  const nextEvent = data.events[0];

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <header className="app-topbar">
        <div className="brand-block">
          <span className="brand-mark">CO</span>
          <div>
            <p className="eyebrow">churchOS Operator Portal</p>
            <p className="brand-caption">
              {data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
            </p>
          </div>
        </div>

        <div className="topbar-actions">
          <AppLink className="ghost-link" href="/app/calendar" navigate={navigate}>
            Calendar
          </AppLink>
          <AppLink className="ghost-link" href="/app/tasks" navigate={navigate}>
            Tasks
          </AppLink>
          <AppLink className="ghost-link" href="/app/activity" navigate={navigate}>
            Activity
          </AppLink>
          <AppLink className="ghost-link" href="/" navigate={navigate}>
            Back to landing page
          </AppLink>
          <span className="status-pill">Grace Community Church</span>
        </div>
      </header>

      <main className="app-layout">
        <section className="dashboard-hero">
          <div className="dashboard-heading">
            <p className="section-label">Dashboard</p>
            <h1 className="app-title">Plan the week without losing the thread.</h1>
            <p className="hero-text">
              This screen answers the core operator questions: what is happening, what is
              unfilled, what is overdue, and what changed recently.
            </p>
          </div>

          <div className="metric-grid">
            <MetricCard label="Events this week" value={String(data.events.length)} tone="neutral" />
            <MetricCard
              label="Coverage gaps"
              value={String(gapCount)}
              tone={gapCount > 0 ? "warm" : "cool"}
            />
            <MetricCard
              label="Open follow-up tasks"
              value={String(openTaskCount)}
              tone={openTaskCount > 0 ? "cool" : "neutral"}
            />
            <MetricCard
              label="Source"
              value={data.source === "mock-api" ? "Live mock" : "Demo"}
              tone="green"
            />
          </div>
        </section>

        <section className="dashboard-grid">
          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Calendar Snapshot</p>
                <h2>Upcoming events</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/calendar" navigate={navigate}>
                {nextEvent ? formatDate(nextEvent.startsAt) : "No events"}
              </AppLink>
            </div>

            <div className="event-stack">
              {data.events.map((event) => (
                <EventCard
                  key={event.id}
                  assignments={data.assignments}
                  event={event}
                  navigate={navigate}
                  team={data.teams.find((item) => item.id === event.teamId) ?? null}
                />
              ))}
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Coverage</p>
                <h2>Serving gaps and assignment status</h2>
              </div>
              <span className="ghost-chip">{gapCount} need attention</span>
            </div>

            <div className="assignment-list">
              {data.assignments.map((assignment) => (
                <AssignmentRow key={assignment.id} assignment={assignment} />
              ))}
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Follow-Up Queue</p>
                <h2>Tasks that still need motion</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/tasks" navigate={navigate}>
                {openTaskCount} active
              </AppLink>
            </div>

            <div className="task-list">
              {data.tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Activity</p>
                <h2>Recent updates</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/activity" navigate={navigate}>
                {data.activity.length} items
              </AppLink>
            </div>

            <div className="activity-list">
              {data.activity.map((item) => (
                <ActivityRow key={item.id} item={item} />
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function MetricCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "warm" | "cool" | "neutral" | "green";
}) {
  return (
    <article className={`metric-card ${tone}`}>
      <p className="section-label">{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

function EventCard({
  assignments,
  event,
  navigate,
  team,
}: {
  assignments: Assignment[];
  event: Event;
  navigate: (pathname: string) => void;
  team: Team | null;
}) {
  const gapCount = eventGapCount(event.id, assignments);

  return (
    <article className="event-card">
      <div className="event-card-head">
        <div>
          <h3>{event.title}</h3>
          <p>{formatDate(event.startsAt)}</p>
        </div>
        <span className={gapCount > 0 ? "status-pill warm" : "status-pill cool"}>
          {gapCount > 0 ? `${gapCount} gap${gapCount === 1 ? "" : "s"}` : "Covered"}
        </span>
      </div>
      <p className="event-card-meta">{team ? `${team.name} team` : "General coordination"}</p>
      <p className="event-card-location">{event.location}</p>
      <p className="event-card-notes">{event.notes}</p>
      <div className="card-link-row">
        <AppLink className="inline-link" href={`/app/events/${event.id}`} navigate={navigate}>
          Open event detail
        </AppLink>
        <AppLink className="inline-link" href={`/app/serving/${event.id}`} navigate={navigate}>
          Open serving plan
        </AppLink>
      </div>
    </article>
  );
}

function AssignmentRow({ assignment }: { assignment: Assignment }) {
  const statusLabel =
    assignment.status === "unfilled"
      ? "Unfilled"
      : assignment.status === "confirmed"
        ? "Confirmed"
        : "Pending";

  return (
    <article className="assignment-row">
      <div>
        <h3>{assignment.roleName}</h3>
        <p>{assignment.assigneeUserId ?? "No assignee yet"}</p>
      </div>
      <span className={`status-pill ${assignment.status === "unfilled" ? "warm" : "cool"}`}>
        {statusLabel}
      </span>
    </article>
  );
}

function TaskCard({ task }: { task: Task }) {
  return (
    <article className="task-card">
      <div className="task-card-head">
        <h3>{task.title}</h3>
        <span className={`status-pill ${task.status === "blocked" ? "warm" : "neutral"}`}>
          {task.status}
        </span>
      </div>
      <p>{task.description}</p>
      <small>{task.dueAt ? `Due ${formatDate(task.dueAt)}` : "No due date"}</small>
    </article>
  );
}

function ActivityRow({ item }: { item: ActivityItem }) {
  return (
    <article className="activity-row">
      <div>
        <h3>{item.message}</h3>
        <p>{item.type}</p>
      </div>
      <small>{formatDate(item.createdAt)}</small>
    </article>
  );
}
