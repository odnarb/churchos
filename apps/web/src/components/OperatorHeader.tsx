import type { PropsWithChildren, ReactNode } from "react";
import {
  LuActivity,
  LuBell,
  LuCalendarDays,
  LuHandHeart,
  LuHeartHandshake,
  LuLayoutDashboard,
  LuLogOut,
  LuSettings,
  LuUsers,
} from "react-icons/lu";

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
  const initials = session.displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const navItems = [
    { href: "/", icon: LuLayoutDashboard, kind: "dashboard" as const, label: "Dashboard" },
    { href: "/app/calendar", icon: LuCalendarDays, kind: "calendar" as const, label: "Calendar" },
    { href: "/app/serving", icon: LuHandHeart, kind: "servingBoard" as const, label: "Serving" },
    { href: "/app/people", icon: LuUsers, kind: "people" as const, label: "People" },
    { href: "/app/care", icon: LuHeartHandshake, kind: "tasks" as const, label: "Care" },
    { href: "/app/administration", icon: LuSettings, kind: "administration" as const, label: "Administration" },
  ].filter((item) => canAccessRouteKind(session.role, item.kind));
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    <header className="app-topbar">
      <div className="brand-block">
        <span className="brand-mark">
          <img alt="" src="/churchOS-logo.png" />
        </span>
        <div>
          <p className="eyebrow">ChurchOS</p>
          <p className="brand-caption">{session.churchName}</p>
        </div>
      </div>

      <nav className="topbar-actions" aria-label="Primary">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <AppLink
              className={`ghost-link ${currentPath === item.href || currentPath.startsWith(`${item.href}/`) ? "active" : ""}`}
              href={item.href}
              key={item.href}
              navigate={navigate}
            >
              <span className="nav-icon"><Icon aria-hidden="true" /></span>
              <span>{item.label}</span>
            </AppLink>
          );
        })}
      </nav>

      <div className="app-utility-actions">
        <AppLink className="icon-link" href="/app/activity" navigate={navigate} title="Activity">
          <LuActivity aria-hidden="true" />
          <span className="sr-only">Activity</span>
        </AppLink>
        <AppLink className="icon-link" href="/app/notifications" navigate={navigate} title="Notifications">
          <LuBell aria-hidden="true" />
          <span className="notification-dot" aria-hidden="true" />
          <span className="sr-only">Notifications</span>
        </AppLink>
        {rightSlot}
      </div>

      <div className="operator-footer">
        <div className="operator-profile">
          <span className="operator-avatar" aria-hidden="true">
            {initials}
          </span>
          <div className="operator-profile-copy">
            <strong>{session.displayName}</strong>
            <span>{roleLabel(session.role)}</span>
          </div>
        </div>
        <button className="operator-signout" onClick={onSignOut} title="Sign out" type="button">
          <LuLogOut aria-hidden="true" />
          <span className="sr-only">Sign out</span>
        </button>
      </div>
      <span className="sr-only">{eyebrow}: {caption}</span>
    </header>
  );
}
