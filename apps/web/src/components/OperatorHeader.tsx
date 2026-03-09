import type { PropsWithChildren, ReactNode } from "react";

import { AppLink } from "./AppLink";

interface OperatorHeaderProps extends PropsWithChildren {
  caption: string;
  eyebrow: string;
  navigate: (pathname: string) => void;
  rightSlot?: ReactNode;
}

export function OperatorHeader({
  caption,
  eyebrow,
  navigate,
  rightSlot,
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
        <AppLink className="ghost-link" href="/app/tasks" navigate={navigate}>
          Tasks
        </AppLink>
        <AppLink className="ghost-link" href="/app/activity" navigate={navigate}>
          Activity
        </AppLink>
        {rightSlot}
      </div>
    </header>
  );
}
