import type { PropsWithChildren, ReactNode } from "react";

import type { OperatorSession } from "../lib/session";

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
        <AppLink className="ghost-link" href="/app" navigate={navigate}>
          Dashboard
        </AppLink>
        <AppLink className="ghost-link" href="/app/calendar" navigate={navigate}>
          Calendar
        </AppLink>
        <AppLink className="ghost-link" href="/app/people" navigate={navigate}>
          People
        </AppLink>
        <AppLink className="ghost-link" href="/app/teams" navigate={navigate}>
          Teams
        </AppLink>
        <AppLink className="ghost-link" href="/app/tasks" navigate={navigate}>
          Tasks
        </AppLink>
        <AppLink className="ghost-link" href="/app/activity" navigate={navigate}>
          Activity
        </AppLink>
        {rightSlot}
        <span className="status-pill">{session.churchName}</span>
        <span className="ghost-chip">{session.displayName}</span>
        <button className="ghost-link" onClick={onSignOut} type="button">
          Sign out
        </button>
      </div>
    </header>
  );
}
