import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { AppLoadingShell } from "../components/States";
import { VisibilityBadge } from "../components/Visibility";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";
import { FiHome, FiUsers } from "react-icons/fi";

interface FamiliesPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

/** Family-centered people view adapted from the Figma dashboard direction. */
export function FamiliesPage({ navigate, onSignOut, session }: FamiliesPageProps) {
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
    return <AppLoadingShell caption="Loading families..." eyebrow="Families" />;
  }

  return (
    <div className="app-shell">
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Families"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The family view is showing local demo data right now." />
        ) : null}
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">People / Families</p>
            <h1 className="app-title">Start with the household context.</h1>
            <p className="hero-text">Families collect people, care work, notes, groups, and serving context into one pastoral view.</p>
          </div>
        </section>
        <section className="card-grid">
          {data.families.map((family) => {
            const members = family.memberPersonIds
              .map((id) => data.people.find((person) => person.id === id)?.name)
              .filter(Boolean);
            return (
              <AppLink
                className="surface-card"
                href={`/app/people/families/${family.id}`}
                key={family.id}
                navigate={navigate}
              >
                <div className="card-header">
                  <h3><FiHome aria-hidden="true" /> {family.displayName}</h3>
                  <VisibilityBadge level="team" />
                </div>
                <p><FiUsers aria-hidden="true" /> {members.length} member{members.length === 1 ? "" : "s"}</p>
                <p>{members.join(", ") || "No members connected yet."}</p>
              </AppLink>
            );
          })}
        </section>
      </main>
    </div>
  );
}
