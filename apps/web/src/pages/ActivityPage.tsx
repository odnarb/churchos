import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";

interface ActivityPageProps {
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

export function ActivityPage({ navigate }: ActivityPageProps) {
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
              <p className="eyebrow">Activity</p>
              <p className="brand-caption">Loading recent updates…</p>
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
            <p className="eyebrow">Activity Stream</p>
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
          <AppLink className="ghost-link" href="/app/tasks" navigate={navigate}>
            Tasks
          </AppLink>
        </div>
      </header>

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Recent changes</p>
            <h1 className="app-title">The update stream that should replace scattered pings.</h1>
            <p className="hero-text">
              This feed keeps operators aware of meaningful schedule and staffing movement
              without forcing them to decode separate channels.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Updates" value={String(data.activity.length)} />
            <DetailStat label="Events" value={String(data.events.length)} />
            <DetailStat label="Open tasks" value={String(data.tasks.length)} />
            <DetailStat label="Source" value={data.source === "mock-api" ? "Live mock" : "Demo"} />
          </div>
        </section>

        <section className="detail-grid">
          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Activity feed</p>
                <h2>Recent operational movement</h2>
              </div>
            </div>

            <div className="activity-list">
              {data.activity.map((item) => (
                <article className="activity-row" key={item.id}>
                  <div>
                    <h3>{item.message}</h3>
                    <p>{item.type}</p>
                  </div>
                  <small>{formatDate(item.createdAt)}</small>
                </article>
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
