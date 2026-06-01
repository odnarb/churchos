import type { ReactNode } from "react";

/** Shared loading shell so route-level loading states keep the Figma app frame. */
export function AppLoadingShell({
  caption,
  eyebrow = "ChurchOS",
}: {
  caption: string;
  eyebrow?: string;
}) {
  return (
    <div className="app-shell">
      <div className="app-grid" />
      <header className="app-topbar loading-topbar">
        <div className="brand-block">
          <span className="brand-mark">
            <img alt="" src="/churchOS-logo.png" />
          </span>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <p className="brand-caption">{caption}</p>
          </div>
        </div>
      </header>
      <main className="app-layout">
        <section className="detail-hero">
          <span className="skeleton-line skeleton-short" aria-hidden="true" />
          <span className="skeleton-line skeleton-title" aria-hidden="true" />
          <span className="skeleton-line" aria-hidden="true" />
        </section>
      </main>
    </div>
  );
}

/** Shared empty-state treatment for screens that have no rows after filtering. */
export function EmptyState({
  action,
  message,
  title,
}: {
  action?: ReactNode;
  message: string;
  title: string;
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        ·
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      {action ? <div className="empty-state-action">{action}</div> : null}
    </div>
  );
}

/** Shared degraded-data banner for API fallback states. */
export function DegradedBanner({ message }: { message: string }) {
  return (
    <div className="degraded-banner" role="status">
      <strong>Backend unavailable.</strong>
      <p>{message}</p>
    </div>
  );
}
