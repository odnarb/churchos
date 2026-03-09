import { useEffect, useState } from "react";

import type { Task } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { OperatorHeader } from "../components/OperatorHeader";
import { loadDashboardData, updateTask } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";

interface TasksPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function TasksPage({ navigate, onSignOut, session }: TasksPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [savingTaskId, setSavingTaskId] = useState<string | null>(null);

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
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Task Queue"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />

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
                <TaskCard
                  key={task.id}
                  navigate={navigate}
                  onChange={async (nextStatus) => {
                    setSavingTaskId(task.id);

                    const result = await updateTask(task.id, {
                      status: nextStatus,
                    });

                    setData((current) => {
                      if (!current) {
                        return current;
                      }

                      return {
                        ...current,
                        tasks: current.tasks.map((item) =>
                          item.id === result.task.id ? result.task : item,
                        ),
                      };
                    });

                    setSavingTaskId(null);
                  }}
                  saving={savingTaskId === task.id}
                  task={task}
                />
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
  onChange,
  saving,
  task,
}: {
  navigate: (pathname: string) => void;
  onChange: (nextStatus: Task["status"]) => Promise<void>;
  saving: boolean;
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
        <button
          className="ghost-chip button-chip"
          disabled={saving}
          onClick={() => onChange(task.status === "done" ? "open" : "done")}
          type="button"
        >
          {saving ? "Saving..." : task.status === "done" ? "Reopen" : "Mark done"}
        </button>
        <span className="ghost-chip">{task.dueAt ? `Due ${formatDate(task.dueAt)}` : "No due date"}</span>
      </div>
    </article>
  );
}
