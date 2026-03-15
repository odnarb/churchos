import { useEffect, useMemo, useState, type FormEvent } from "react";

import type { Event, EventCreateInput, Team } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { createEvent, loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";

interface CalendarPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

type CalendarViewMode = "day" | "week" | "month";

function formatDay(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function startOfDay(value: string | Date) {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
}

function getDayKey(value: string) {
  return startOfDay(value).toISOString().slice(0, 10);
}

function startOfWeek(value: string | Date) {
  const date = startOfDay(value);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  return date;
}

function startOfMonth(value: string | Date) {
  const date = startOfDay(value);
  date.setDate(1);
  return date;
}

function formatWeekLabel(value: string) {
  const start = startOfWeek(value);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  });
  return `${formatter.format(start)} - ${formatter.format(end)}`;
}

function formatMonthLabel(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function getGroupMeta(viewMode: CalendarViewMode, value: string) {
  if (viewMode === "day") {
    return {
      key: getDayKey(value),
      label: formatDay(value),
    };
  }

  if (viewMode === "week") {
    return {
      key: startOfWeek(value).toISOString().slice(0, 10),
      label: formatWeekLabel(value),
    };
  }

  return {
    key: startOfMonth(value).toISOString().slice(0, 7),
    label: formatMonthLabel(value),
  };
}

export function CalendarPage({ navigate, onSignOut, session }: CalendarPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [viewMode, setViewMode] = useState<CalendarViewMode>("week");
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

    void loadDashboardData().then((nextData) => {
      if (!cancelled) {
        setData(nextData);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const grouped = useMemo(() => {
    if (!data) {
      return [];
    }

    const groups = new Map<string, { events: Event[]; label: string }>();

    for (const event of data.events) {
      const meta = getGroupMeta(viewMode, event.startsAt);
      const existing = groups.get(meta.key) ?? { events: [], label: meta.label };
      existing.events.push(event);
      groups.set(meta.key, existing);
    }

    return [...groups.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, group]) => ({
        key,
        label: group.label,
        events: group.events.sort((left, right) => left.startsAt.localeCompare(right.startsAt)),
      }));
  }, [data, viewMode]);

  if (!data) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
            <div>
              <p className="eyebrow">Calendar</p>
              <p className="brand-caption">Loading event calendar…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const onCreateEvent = async (event: FormEvent<HTMLFormElement>) => {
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
        error: "Fill out all event fields before adding it to the calendar.",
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

    const payload: EventCreateInput = {
      title,
      teamId,
      startsAt: startDate.toISOString(),
      endsAt: endDate.toISOString(),
      location,
      notes,
    };

    try {
      const result = await createEvent(payload);

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          events: [...current.events, result.event],
          activity: [
            {
              id: `local-activity-event-${result.event.id}`,
              churchId: result.event.churchId,
              type: "event.created",
              message: `${result.event.title} added to the calendar.`,
              createdAt: result.event.createdAt,
            },
            ...current.activity,
          ],
        };
      });

      setDraft({
        title: "",
        teamId: "",
        startsAt: "",
        endsAt: "",
        location: "",
        notes: "",
      });
      setCreateState({
        status: "idle",
        error: null,
      });
    } catch {
      setCreateState({
        status: "idle",
        error: "Something went wrong while adding the event.",
      });
    }
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Calendar"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Calendar View</p>
            <h1 className="app-title">See the week as time, not just work objects.</h1>
            <p className="hero-text">
              The calendar view gives operators a time-based picture of ministry movement,
              staffing context, and where the next transitions are happening.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Events" value={String(data.events.length)} />
            <DetailStat label="Teams" value={String(data.teams.length)} />
            <DetailStat label="Periods in view" value={String(grouped.length)} />
            <DetailStat label="Source" value={data.source === "mock-api" ? "Live mock" : "Demo"} />
          </div>
        </section>

        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The calendar is showing local demo data right now. New events and schedule changes here may not reflect the backend until the API is running again." />
        ) : null}

        <section className="detail-grid">
          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Create event</p>
                <h2>Put the next gathering on the board</h2>
              </div>
            </div>

            <form className="detail-form" onSubmit={onCreateEvent}>
              <label className="field">
                <span>Title</span>
                <input
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      title: inputEvent.target.value,
                    }))
                  }
                  placeholder="Sunday prayer night"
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
                  <option value="">Select a team</option>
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
                  placeholder="Main Auditorium"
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
                  placeholder="Capture what operators, leaders, and volunteers need to know."
                  rows={4}
                  value={draft.notes}
                />
              </label>

              <div className="form-actions">
                <button
                  className="primary-button"
                  disabled={createState.status === "saving"}
                  type="submit"
                >
                  {createState.status === "saving" ? "Adding event..." : "Add event"}
                </button>
                <p>
                  This creates the calendar object first. Serving roles and follow-up can attach
                  after the event exists.
                </p>
              </div>

              {createState.error ? (
                <p className="form-error" role="alert">
                  {createState.error}
                </p>
              ) : null}
            </form>
          </article>

          <article className="detail-panel detail-panel-contrast">
            <div className="panel-head">
              <div>
                <p className="section-label">Operator note</p>
                <h2>Keep the event object narrow</h2>
              </div>
            </div>
            <p className="detail-copy">
              The event is the scheduling spine. Put the right team, time, and context here first,
              then layer in assignments and follow-up after it exists.
            </p>
            <ul className="detail-list">
              <li>Use notes for the operating context, not sermon manuscripts or long archives.</li>
              <li>Choose the team that owns the coordination load.</li>
              <li>Only add events that create real staffing or follow-up work.</li>
            </ul>
          </article>

          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Calendar timeline</p>
                <h2>Upcoming events by {viewMode}</h2>
              </div>
              <div className="calendar-view-toggle" role="tablist" aria-label="Calendar views">
                <CalendarViewButton
                  active={viewMode === "day"}
                  label="Day"
                  onClick={() => setViewMode("day")}
                />
                <CalendarViewButton
                  active={viewMode === "week"}
                  label="Week"
                  onClick={() => setViewMode("week")}
                />
                <CalendarViewButton
                  active={viewMode === "month"}
                  label="Month"
                  onClick={() => setViewMode("month")}
                />
              </div>
            </div>

            <div className="calendar-day-list">
              {grouped.map((group) => (
                <section className="calendar-day-group" key={group.key}>
                  <div className="calendar-day-header">
                    <h3>{group.label}</h3>
                    <span className="ghost-chip">{group.events.length} event(s)</span>
                  </div>

                  <div className="calendar-event-list">
                    {group.events.map((event) => (
                      <CalendarEventCard
                        event={event}
                        key={event.id}
                        navigate={navigate}
                        team={data.teams.find((item) => item.id === event.teamId) ?? null}
                      />
                    ))}
                  </div>
                </section>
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

function CalendarViewButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={active}
      className={`button-chip ghost-chip ${active ? "calendar-view-active" : ""}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

function CalendarEventCard({
  event,
  navigate,
  team,
}: {
  event: Event;
  navigate: (pathname: string) => void;
  team: Team | null;
}) {
  return (
    <article className="calendar-event-card">
      <div className="calendar-event-time">
        <strong>{formatTime(event.startsAt)}</strong>
        <span>{formatTime(event.endsAt)}</span>
      </div>

      <div className="calendar-event-body">
        <div className="calendar-event-head">
          <div>
            <h3>{event.title}</h3>
            <p>{team ? `${team.name} team` : "General coordination"}</p>
          </div>
          <span className="ghost-chip">{event.location}</span>
        </div>
        <p className="event-card-notes">{event.notes}</p>
        <div className="card-link-row">
          <AppLink className="inline-link" href={`/app/events/${event.id}`} navigate={navigate}>
            Event detail
          </AppLink>
          <AppLink className="inline-link" href={`/app/serving/${event.id}`} navigate={navigate}>
            Serving plan
          </AppLink>
        </div>
      </div>
    </article>
  );
}
