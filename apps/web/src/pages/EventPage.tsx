import { useEffect, useState, type FormEvent } from "react";

import type { Event, EventUpdateInput, Task } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { loadEventWorkspace, type EventWorkspaceData, updateEvent } from "../lib/api";
import { personDisplayLabel } from "../lib/people";
import type { OperatorSession } from "../lib/session";

interface EventPageProps {
  eventId: string;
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

function toDateTimeLocalValue(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);

  return local.toISOString().slice(0, 16);
}

export function EventPage({ eventId, navigate, onSignOut, session }: EventPageProps) {
  const [data, setData] = useState<EventWorkspaceData | null>(null);
  const [createState, setCreateState] = useState<{
    error: string | null;
    status: "idle" | "saving";
  }>({
    status: "idle",
    error: null,
  });
  const [draft, setDraft] = useState({
    title: "",
    teamId: "",
    startsAt: "",
    endsAt: "",
    location: "",
    notes: "",
  });

  useEffect(() => {
    let cancelled = false;

    void loadEventWorkspace(eventId).then((nextData) => {
      if (!cancelled) {
        setData(nextData);
        if (nextData.event) {
          setDraft({
            title: nextData.event.title,
            teamId: nextData.event.teamId,
            startsAt: toDateTimeLocalValue(nextData.event.startsAt),
            endsAt: toDateTimeLocalValue(nextData.event.endsAt),
            location: nextData.event.location,
            notes: nextData.event.notes,
          });
        }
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

  const onSaveEvent = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = draft.title.trim();
    const teamId = draft.teamId.trim();
    const startsAt = draft.startsAt.trim();
    const endsAt = draft.endsAt.trim();
    const location = draft.location.trim();
    const notes = draft.notes.trim();

    if (
      title.length === 0 ||
      teamId.length === 0 ||
      startsAt.length === 0 ||
      endsAt.length === 0 ||
      location.length === 0 ||
      notes.length === 0
    ) {
      setCreateState({
        status: "idle",
        error: "Fill out all event fields before saving changes.",
      });
      return;
    }

    const startDate = new Date(startsAt);
    const endDate = new Date(endsAt);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate.getTime() <= startDate.getTime()
    ) {
      setCreateState({
        status: "idle",
        error: "End time must be later than start time.",
      });
      return;
    }

    setCreateState({
      status: "saving",
      error: null,
    });

    const payload: EventUpdateInput = {
      title,
      teamId,
      startsAt: startDate.toISOString(),
      endsAt: endDate.toISOString(),
      location,
      notes,
    };

    try {
      const result = await updateEvent(data.event.id, payload);

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          event: result.event,
          events: current.events.map((item) => (item.id === result.event.id ? result.event : item)),
          team: current.teams.find((item) => item.id === result.event.teamId) ?? null,
          activity: [
            {
              id: `local-activity-event-update-${result.event.id}-${result.event.updatedAt}`,
              churchId: result.event.churchId,
              type: "event.updated",
              message: `${result.event.title} event details updated.`,
              createdAt: result.event.updatedAt,
            },
            ...current.activity,
          ],
        };
      });

      setCreateState({
        status: "idle",
        error: null,
      });
    } catch {
      setCreateState({
        status: "idle",
        error: "Something went wrong while saving the event.",
      });
    }
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Event Detail"
        navigate={navigate}
        onSignOut={onSignOut}
        rightSlot={
          <AppLink
            className="ghost-link"
            href={`/app/serving/${data.event.id}`}
            navigate={navigate}
          >
            Open serving plan
          </AppLink>
        }
        session={session}
      />

      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The event detail is showing local demo data right now. Schedule edits and related follow-up here may not reflect the backend until the API is running again." />
        ) : null}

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
                <p className="section-label">Edit event</p>
                <h2>Event context and schedule</h2>
              </div>
            </div>

            <form className="detail-form" onSubmit={onSaveEvent}>
              <label className="field">
                <span>Title</span>
                <input
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      title: inputEvent.target.value,
                    }))
                  }
                  type="text"
                  value={draft.title}
                />
              </label>

              <label className="field">
                <span>Team</span>
                <select
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      teamId: inputEvent.target.value,
                    }))
                  }
                  value={draft.teamId}
                >
                  {data.teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Starts at</span>
                <input
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      startsAt: inputEvent.target.value,
                    }))
                  }
                  type="datetime-local"
                  value={draft.startsAt}
                />
              </label>

              <label className="field">
                <span>Ends at</span>
                <input
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      endsAt: inputEvent.target.value,
                    }))
                  }
                  type="datetime-local"
                  value={draft.endsAt}
                />
              </label>

              <label className="field">
                <span>Location</span>
                <input
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      location: inputEvent.target.value,
                    }))
                  }
                  type="text"
                  value={draft.location}
                />
              </label>

              <label className="field field-full">
                <span>Notes</span>
                <textarea
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      notes: inputEvent.target.value,
                    }))
                  }
                  rows={5}
                  value={draft.notes}
                />
              </label>

              <div className="form-actions">
                <button
                  className="primary-button"
                  disabled={createState.status === "saving"}
                  type="submit"
                >
                  {createState.status === "saving" ? "Saving changes..." : "Save event changes"}
                </button>
                <p>Keep times, room, and notes accurate here so staffing and follow-up stay anchored.</p>
              </div>

              {createState.error ? (
                <p className="form-error" role="alert">
                  {createState.error}
                </p>
              ) : null}
            </form>

            <dl className="detail-keylist">
              <div>
                <dt>Owner</dt>
                <dd>{personDisplayLabel(data.people, data.event.ownerUserId)}</dd>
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
                <p className="section-label">Operator note</p>
                <h2>Edit the source object before chasing downstream confusion</h2>
              </div>
            </div>
            <p className="detail-copy">
              If the event details are wrong, everything downstream gets noisier: staffing, room
              readiness, and follow-up all start from the calendar object.
            </p>
            <ul className="detail-list">
              <li>Update the room and times before you reshuffle volunteers.</li>
              <li>Use notes for operator context that others will actually reference.</li>
              <li>Move into the serving plan once the event spine is correct.</li>
            </ul>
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
          <span className="brand-mark">
            <img alt="" src="/churchOS-logo.png" />
          </span>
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
