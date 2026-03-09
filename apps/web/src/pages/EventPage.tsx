import { useEffect, useState } from "react";

import type { Event, Task } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { loadEventWorkspace, type EventWorkspaceData } from "../lib/api";

interface EventPageProps {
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

export function EventPage({ eventId, navigate }: EventPageProps) {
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
    return <LoadingState label="Loading event detail…" />;
  }

  if (!data.event) {
    return (
      <NotFoundState
        description="The requested event could not be found in the current demo or mock API dataset."
        navigate={navigate}
        title="Event not found"
      />
    );
  }

  const relatedActivity = data.activity.filter((item) =>
    item.message.toLowerCase().includes(data.event!.title.toLowerCase()) ||
    item.message.toLowerCase().includes(data.event!.location.toLowerCase()),
  );

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <header className="app-topbar">
        <div className="brand-block">
          <span className="brand-mark">CO</span>
          <div>
            <p className="eyebrow">Event Detail</p>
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
            href={`/app/serving/${data.event.id}`}
            navigate={navigate}
          >
            Open serving plan
          </AppLink>
        </div>
      </header>

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Event</p>
            <h1 className="app-title">{data.event.title}</h1>
            <p className="hero-text">
              Review event context, related tasks, and the operating details that drive serving
              coverage and follow-up.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Starts" value={formatDate(data.event.startsAt)} />
            <DetailStat label="Ends" value={formatDate(data.event.endsAt)} />
            <DetailStat label="Location" value={data.event.location} />
            <DetailStat label="Team" value={data.team?.name ?? "General"} />
          </div>
        </section>

        <section className="detail-grid">
          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Notes</p>
                <h2>Event context</h2>
              </div>
            </div>

            <p className="detail-copy">{data.event.notes}</p>
            <dl className="detail-keylist">
              <div>
                <dt>Owner</dt>
                <dd>{data.event.ownerUserId}</dd>
              </div>
              <div>
                <dt>Related tasks</dt>
                <dd>{data.tasksForEvent.length}</dd>
              </div>
              <div>
                <dt>Serving roles</dt>
                <dd>{data.assignmentsForEvent.length}</dd>
              </div>
            </dl>
          </article>

          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Follow-Up</p>
                <h2>Tasks tied to this event</h2>
              </div>
            </div>

            <div className="task-list">
              {data.tasksForEvent.length > 0 ? (
                data.tasksForEvent.map((task) => <TaskCard key={task.id} task={task} />)
              ) : (
                <EmptyPanelMessage message="No follow-up tasks are tied to this event yet." />
              )}
            </div>
          </article>

          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Activity</p>
                <h2>Recent changes</h2>
              </div>
            </div>

            <div className="activity-list">
              {relatedActivity.length > 0 ? (
                relatedActivity.map((item) => (
                  <article className="activity-row" key={item.id}>
                    <div>
                      <h3>{item.message}</h3>
                      <p>{item.type}</p>
                    </div>
                    <small>{formatDate(item.createdAt)}</small>
                  </article>
                ))
              ) : (
                <EmptyPanelMessage message="No event-specific activity is available yet." />
              )}
            </div>
          </article>

          <article className="detail-panel detail-panel-contrast">
            <div className="panel-head">
              <div>
                <p className="section-label">Next Action</p>
                <h2>Serving plan workflow</h2>
              </div>
            </div>
            <p className="detail-copy">
              The next operator move for this event is staffing clarity: which roles are filled,
              which are pending, and which still need attention.
            </p>
            <AppLink
              className="primary-button"
              href={`/app/serving/${data.event.id}`}
              navigate={navigate}
            >
              Open serving plan
            </AppLink>
          </article>
        </section>
      </main>
    </div>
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

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <article className="detail-stat">
      <p className="section-label">{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

function EmptyPanelMessage({ message }: { message: string }) {
  return <p className="empty-panel-message">{message}</p>;
}

function LoadingState({ label }: { label: string }) {
  return (
    <div className="app-shell">
      <div className="app-grid" />
      <header className="app-topbar">
        <div className="brand-block">
          <span className="brand-mark">CO</span>
          <div>
            <p className="eyebrow">churchOS</p>
            <p className="brand-caption">{label}</p>
          </div>
        </div>
      </header>
    </div>
  );
}

function NotFoundState({
  description,
  navigate,
  title,
}: {
  description: string;
  navigate: (pathname: string) => void;
  title: string;
}) {
  return (
    <div className="app-shell">
      <div className="app-grid" />
      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Not found</p>
            <h1 className="app-title">{title}</h1>
            <p className="hero-text">{description}</p>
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
