import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { AppLoadingShell } from "../components/States";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";
import { FiCalendar, FiUsers } from "react-icons/fi";

interface GroupsPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

/** People subroute for small groups, classes, and serving/ministry groups. */
export function GroupsPage({ navigate, onSignOut, session }: GroupsPageProps) {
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
    return <AppLoadingShell caption="Loading groups..." eyebrow="Groups" />;
  }

  return (
    <div className="app-shell">
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Groups"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The groups view is showing local demo data right now." />
        ) : null}
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">People / Groups</p>
            <h1 className="app-title">Teams, groups, and classes in one place.</h1>
            <p className="hero-text">Reflect how the church actually meets and who carries responsibility.</p>
          </div>
        </section>
        <section className="card-grid">
          {data.groups.map((group) => {
            const team = data.teams.find((item) => item.id === group.teamId) ?? null;
            const target = group.teamId ? `/app/teams/${group.teamId}` : "/app/people/groups";
            return (
              <AppLink className="surface-card" href={target} key={group.id} navigate={navigate}>
                <div className="card-header">
                  <h3><FiUsers aria-hidden="true" /> {group.name}</h3>
                  <span className="status-pill neutral">{group.type.replace("_", " ")}</span>
                </div>
                <p><FiCalendar aria-hidden="true" /> {group.memberPersonIds.length} members</p>
                <p>{team ? `Connected to ${team.name}` : "No serving team connected yet."}</p>
              </AppLink>
            );
          })}
        </section>
      </main>
    </div>
  );
}
