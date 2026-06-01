import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { AppLoadingShell } from "../components/States";
import { RestrictedPlaceholder, VisibilityBadge } from "../components/Visibility";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";

interface FamilyDetailPageProps {
  familyId: string;
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

/** Household detail screen for family context, care, groups, and pastoral notes. */
export function FamilyDetailPage({ familyId, navigate, onSignOut, session }: FamilyDetailPageProps) {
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
    return <AppLoadingShell caption="Loading family..." eyebrow="Family" />;
  }

  const family = data.families.find((item) => item.id === familyId) ?? data.families[0] ?? null;
  const members = family ? family.memberPersonIds.map((id) => data.people.find((person) => person.id === id)).filter(Boolean) : [];
  const relatedGroups = data.groups.filter((group) =>
    group.memberPersonIds.some((id) => family?.memberPersonIds.includes(id)),
  );
  const relatedTasks = data.tasks.filter((task) =>
    task.ownerUserId && family?.memberPersonIds.includes(task.ownerUserId),
  );

  return (
    <div className="app-shell">
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Family Detail"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The family detail is showing local demo data right now." />
        ) : null}
        <AppLink className="inline-link" href="/app/people/families" navigate={navigate}>
          Back to families
        </AppLink>
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Family Detail</p>
            <h1 className="app-title">{family?.displayName ?? "Family not found"}</h1>
            <p className="hero-text">Household context for care, groups, serving, recent activity, and notes.</p>
          </div>
          <VisibilityBadge level="team" />
        </section>
        <section className="detail-grid">
          <Panel title="Members">
            {members.map((member) => member ? <p key={member.id}>{member.name}</p> : null)}
          </Panel>
          <Panel title="Groups">
            {relatedGroups.length > 0 ? relatedGroups.map((group) => <p key={group.id}>{group.name}</p>) : <p>No groups connected yet.</p>}
          </Panel>
          <Panel title="Care actions">
            {relatedTasks.length > 0 ? relatedTasks.map((task) => (
              <div className="mini-row" key={task.id}>
                <span>{task.title}</span>
                <VisibilityBadge level="pastoral" showLabel={false} />
              </div>
            )) : <p>No open family-owned care actions.</p>}
          </Panel>
          <Panel title="Notes">
            {data.comments
              .filter((comment) => members.some((member) => member?.id === comment.targetId))
              .map((comment) => (
                <div className="note-card" key={comment.id}>
                  <VisibilityBadge level="leadership" />
                  <p>{comment.body}</p>
                </div>
              ))}
            <RestrictedPlaceholder summary="1 pastoral note is hidden from your view." />
          </Panel>
        </section>
      </main>
    </div>
  );
}

function Panel({ children, title }: { children: ReactNode; title: string }) {
  return (
    <article className="detail-panel">
      <h2>{title}</h2>
      <div className="stack">{children}</div>
    </article>
  );
}
