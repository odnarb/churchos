import type { PropsWithChildren, ReactNode } from "react";

import type { OperatorSession } from "../lib/session";
import { canAccessRouteKind, roleLabel } from "../lib/session";

import { AppLink } from "./AppLink";

interface OperatorHeaderProps extends PropsWithChildren {
  caption: string;
  eyebrow: string;
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  rightSlot?: ReactNode;
  session: OperatorSession;
}

export function OperatorHeader({
  caption,
  eyebrow,
  navigate,
  onSignOut,
  rightSlot,
  session,
}: OperatorHeaderProps) {
  const navItems = [
    { href: "/app", kind: "dashboard" as const, label: "Dashboard" },
    { href: "/app/calendar", kind: "calendar" as const, label: "Calendar" },
    { href: "/app/people", kind: "people" as const, label: "People" },
    { href: "/app/teams", kind: "teams" as const, label: "Teams" },
    { href: "/app/tasks", kind: "tasks" as const, label: "Tasks" },
    { href: "/app/activity", kind: "activity" as const, label: "Activity" },
  ].filter((item) => canAccessRouteKind(session.role, item.kind));

  return (
    <header className="app-topbar">
      <div className="brand-block">
        <span className="brand-mark">CO</span>
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <p className="brand-caption">{caption}</p>
        </div>
      </div>

      <div className="topbar-actions">
        {navItems.map((item) => (
          <AppLink className="ghost-link" href={item.href} key={item.href} navigate={navigate}>
            {item.label}
          </AppLink>
        ))}
        {rightSlot}
        <span className="status-pill">{session.churchName}</span>
        <span className="status-pill neutral">{roleLabel(session.role)}</span>
        <span className="ghost-chip">{session.displayName}</span>
        <button className="ghost-link" onClick={onSignOut} type="button">
          Reset demo
        </button>
      </div>
    </header>
  );
}
