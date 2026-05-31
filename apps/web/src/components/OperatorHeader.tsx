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
    { href: "/", icon: "D", kind: "dashboard" as const, label: "Dashboard" },
    { href: "/app/calendar", icon: "C", kind: "calendar" as const, label: "Calendar" },
    { href: "/app/serving", icon: "S", kind: "servingBoard" as const, label: "Serving" },
    { href: "/app/people", icon: "P", kind: "people" as const, label: "People" },
    { href: "/app/care", icon: "H", kind: "tasks" as const, label: "Care" },
    { href: "/app/administration", icon: "A", kind: "administration" as const, label: "Administration" },
  ].filter((item) => canAccessRouteKind(session.role, item.kind));
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    <header className="app-topbar">
      <div className="brand-block">
        <span className="brand-mark">✚</span>
        <div>
          <p className="eyebrow">ChurchOS</p>
          <p className="brand-caption">{session.churchName}</p>
        </div>
      </div>

      <nav className="topbar-actions" aria-label="Primary">
        {navItems.map((item) => (
          <AppLink
            className={`ghost-link ${currentPath === item.href || currentPath.startsWith(`${item.href}/`) ? "active" : ""}`}
            href={item.href}
            key={item.href}
            navigate={navigate}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </AppLink>
        ))}
      </nav>

      <div className="app-utility-actions">
        <AppLink className="icon-link" href="/app/activity" navigate={navigate}>
          Activity
        </AppLink>
        <AppLink className="icon-link" href="/app/notifications" navigate={navigate}>
          Notifications
        </AppLink>
        {rightSlot}
      </div>

      <div className="operator-footer">
        <span className="status-pill">{session.churchName}</span>
        <span className="status-pill neutral">{roleLabel(session.role)}</span>
        <span className="ghost-chip">{session.displayName}</span>
        <button className="ghost-link" onClick={onSignOut} type="button">
          Sign out
        </button>
      </div>
      <span className="sr-only">{eyebrow}: {caption}</span>
    </header>
  );
}
