import type { ReactNode } from "react";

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
