import { useEffect, useState } from "react";

import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { AppLoadingShell } from "../components/States";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";
import { FiBell } from "react-icons/fi";

interface NotificationsPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

/** Dedicated notification center backed by Phase 2 draft/execution data. */
export function NotificationsPage({ navigate, onSignOut, session }: NotificationsPageProps) {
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
    return <AppLoadingShell caption="Loading notifications..." eyebrow="Notifications" />;
  }

  const items = [
    ...data.notificationDrafts.map((item) => ({
      id: item.id,
      status: item.status === "prepared" ? "Unread" : "Sent",
      title: item.summary,
      subtitle: `${item.channel.toUpperCase()} · ${item.audienceLabel}`,
      when: item.createdAt,
    })),
    ...data.notificationExecutions.map((item) => ({
      id: item.id,
      status: item.status,
      title: item.summary,
      subtitle: `${item.channel.toUpperCase()} · ${item.deliveryTarget}`,
      when: item.sentAt,
    })),
  ].sort((left, right) => right.when.localeCompare(left.when));

  return (
    <div className="app-shell">
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Notifications"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="Notifications are showing local demo data right now." />
        ) : null}
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Notifications</p>
            <h1 className="app-title">Messages that need review.</h1>
            <p className="hero-text">A dedicated view for prepared drafts, sends, and delivery history.</p>
          </div>
        </section>
        <section className="dashboard-panel">
          <div className="activity-list">
            {items.map((item) => (
              <article className="activity-row" key={item.id}>
                <span className="surface-icon compact"><FiBell aria-hidden="true" /></span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
                <span className="status-pill warm">{item.status}</span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
