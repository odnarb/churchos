import { useEffect, useMemo, useState } from "react";

import type { Event, Team } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";

interface CalendarPageProps {
  navigate: (pathname: string) => void;
}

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

function getDayKey(value: string) {
  return new Date(value).toISOString().slice(0, 10);
}

export function CalendarPage({ navigate }: CalendarPageProps) {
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

  const grouped = useMemo(() => {
    if (!data) {
      return [];
    }

    const groups = new Map<string, Event[]>();

    for (const event of data.events) {
      const key = getDayKey(event.startsAt);
      const existing = groups.get(key) ?? [];
      existing.push(event);
      groups.set(key, existing);
    }

    return [...groups.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, events]) => ({
        key,
        label: formatDay(events[0]!.startsAt),
        events: events.sort((left, right) => left.startsAt.localeCompare(right.startsAt)),
      }));
  }, [data]);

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

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <header className="app-topbar">
        <div className="brand-block">
          <span className="brand-mark">CO</span>
          <div>
            <p className="eyebrow">Calendar</p>
            <p className="brand-caption">
              {data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
            </p>
          </div>
        </div>

        <div className="topbar-actions">
          <AppLink className="ghost-link" href="/app" navigate={navigate}>
            Dashboard
          </AppLink>
          <AppLink className="ghost-link" href="/app/tasks" navigate={navigate}>
            Tasks
          </AppLink>
          <AppLink className="ghost-link" href="/app/activity" navigate={navigate}>
            Activity
          </AppLink>
        </div>
      </header>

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
            <DetailStat label="Days in view" value={String(grouped.length)} />
            <DetailStat label="Source" value={data.source === "mock-api" ? "Live mock" : "Demo"} />
          </div>
        </section>

        <section className="detail-grid">
          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Weekly timeline</p>
                <h2>Upcoming events by day</h2>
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
