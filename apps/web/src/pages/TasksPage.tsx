import { useEffect, useState } from "react";

import type { Task } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";

interface TasksPageProps {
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

export function TasksPage({ navigate }: TasksPageProps) {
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
              <p className="eyebrow">Tasks</p>
              <p className="brand-caption">Loading follow-up queue…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const activeTasks = data.tasks.filter((task) => task.status !== "done");

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <header className="app-topbar">
        <div className="brand-block">
          <span className="brand-mark">CO</span>
          <div>
            <p className="eyebrow">Task Queue</p>
            <p className="brand-caption">
              {data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
            </p>
          </div>
        </div>

        <div className="topbar-actions">
          <AppLink className="ghost-link" href="/app" navigate={navigate}>
            Dashboard
          </AppLink>
          <AppLink className="ghost-link" href="/app/calendar" navigate={navigate}>
            Calendar
          </AppLink>
          <AppLink className="ghost-link" href="/app/activity" navigate={navigate}>
            Activity
          </AppLink>
        </div>
      </header>

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Follow-Up Queue</p>
            <h1 className="app-title">Everything that still needs movement.</h1>
            <p className="hero-text">
              This view keeps the operator focused on open work across events and ministries,
              instead of relying on memory and scattered reminders.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Active tasks" value={String(activeTasks.length)} />
            <DetailStat
              label="Blocked tasks"
              value={String(data.tasks.filter((task) => task.status === "blocked").length)}
            />
            <DetailStat label="Events represented" value={String(data.events.length)} />
            <DetailStat label="Source" value={data.source === "mock-api" ? "Live mock" : "Demo"} />
          </div>
        </section>

        <section className="detail-grid">
          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Tasks</p>
                <h2>Open and blocked follow-up</h2>
              </div>
            </div>

            <div className="task-list">
              {activeTasks.map((task) => (
                <TaskCard key={task.id} task={task} navigate={navigate} />
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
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

function TaskCard({
  navigate,
  task,
}: {
  navigate: (pathname: string) => void;
  task: Task;
}) {
  return (
    <article className="task-card">
      <div className="task-card-head">
        <div>
          <h3>{task.title}</h3>
          <p>{task.eventId ?? "No event linked"}</p>
        </div>
        <span className={`status-pill ${task.status === "blocked" ? "warm" : "neutral"}`}>
          {task.status}
        </span>
      </div>
      <p>{task.description}</p>
      <div className="card-link-row">
        {task.eventId ? (
          <AppLink className="inline-link" href={`/app/events/${task.eventId}`} navigate={navigate}>
            Open event
          </AppLink>
        ) : null}
        <span className="ghost-chip">{task.dueAt ? `Due ${formatDate(task.dueAt)}` : "No due date"}</span>
      </div>
    </article>
  );
}
