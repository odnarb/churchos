import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import { OperatorHeader } from "../components/OperatorHeader";
import { loadDashboardData, sendNotificationDraft } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";

interface ActivityPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

type ActivityFilter = "all" | "events" | "assignments" | "tasks" | "teams" | "notifications";

function activityGroup(type: string): Exclude<ActivityFilter, "all"> {
  if (type.startsWith("event.")) {
    return "events";
  }

  if (type.startsWith("assignment.")) {
    return "assignments";
  }

  if (type.startsWith("task.")) {
    return "tasks";
  }

  if (type.startsWith("notification.")) {
    return "notifications";
  }

  return "teams";
}

function activityTone(type: string) {
  const group = activityGroup(type);

  if (group === "assignments") {
    return "warm";
  }

  if (group === "events") {
    return "cool";
  }

  if (group === "tasks") {
    return "neutral";
  }

  return "green";
}

export function ActivityPage({ navigate, onSignOut, session }: ActivityPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [activeFilter, setActiveFilter] = useState<ActivityFilter>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastLoadedAt, setLastLoadedAt] = useState<string | null>(null);
  const [sendingDraftId, setSendingDraftId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    void loadDashboardData().then((nextData) => {
      if (!cancelled) {
        setData(nextData);
        setLastLoadedAt(new Date().toISOString());
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!data) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
            <div>
              <p className="eyebrow">Activity</p>
              <p className="brand-caption">Loading recent updates…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const filteredActivity = data.activity.filter((item) =>
    activeFilter === "all" ? true : activityGroup(item.type) === activeFilter,
  );
  const preparedDrafts = data.notificationDrafts.filter((item) => item.status === "prepared");

  const notificationPrep = [
    {
      id: "coverage-gaps",
      label: "Serving gaps",
      tone: data.assignments.some((item) => item.status === "unfilled") ? "warm" : "cool",
      message: `${data.assignments.filter((item) => item.status === "unfilled").length} role(s) still need coverage before event day.`,
    },
    {
      id: "blocked-tasks",
      label: "Blocked tasks",
      tone: data.tasks.some((item) => item.status === "blocked") ? "warm" : "neutral",
      message: `${data.tasks.filter((item) => item.status === "blocked").length} task(s) are blocked and likely need operator intervention.`,
    },
    {
      id: "due-soon",
      label: "Due soon",
      tone: data.tasks.some((item) => item.status !== "done" && item.dueAt) ? "neutral" : "cool",
      message: `${data.tasks.filter((item) => item.status !== "done" && item.dueAt).length} active task(s) currently have due dates attached.`,
    },
  ];

  const eventCounts = {
    events: data.activity.filter((item) => activityGroup(item.type) === "events").length,
    assignments: data.activity.filter((item) => activityGroup(item.type) === "assignments").length,
    tasks: data.activity.filter((item) => activityGroup(item.type) === "tasks").length,
    notifications: data.activity.filter((item) => activityGroup(item.type) === "notifications").length,
    teams: data.activity.filter((item) => activityGroup(item.type) === "teams").length,
  };

  const renderNotificationAction = (
    actionLabel: string | null,
    actionUrl: string | null,
    fallbackKey: string,
  ) => {
    if (!actionLabel || !actionUrl) {
      return null;
    }

    if (actionUrl.startsWith("/")) {
      return (
        <div className="card-link-row">
          <AppLink
            className="inline-link"
            href={actionUrl}
            key={fallbackKey}
            navigate={navigate}
          >
            {actionLabel}
          </AppLink>
        </div>
      );
    }

    return (
      <div className="card-link-row">
        <a className="inline-link" href={actionUrl} key={fallbackKey} rel="noreferrer" target="_blank">
          {actionLabel}
        </a>
      </div>
    );
  };

  const renderNotificationMessage = (
    item: DashboardData["notificationDrafts"][number] | DashboardData["notificationExecutions"][number],
  ) => (
    <>
      <h3>{item.summary}</h3>
      {item.channel === "email" ? (
        <>
          {item.emailSubject ? <p>Subject: {item.emailSubject}</p> : null}
          {item.emailBody ? <p>{item.emailBody}</p> : null}
        </>
      ) : item.smsText ? (
        <p>SMS: {item.smsText}</p>
      ) : null}
    </>
  );

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Activity Stream"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Recent changes</p>
            <h1 className="app-title">The update stream that should replace scattered pings.</h1>
            <p className="hero-text">
              This feed keeps operators aware of meaningful schedule and staffing movement
              without forcing them to decode separate channels.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Updates" value={String(data.activity.length)} />
            <DetailStat label="Event changes" value={String(eventCounts.events)} />
            <DetailStat label="Assignment changes" value={String(eventCounts.assignments)} />
            <DetailStat label="Prepared reminders" value={String(preparedDrafts.length)} />
            <DetailStat label="Sent reminders" value={String(data.notificationExecutions.length)} />
          </div>
        </section>

        <section className="detail-grid">
          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Prepared reminders</p>
                <h2>The queue before anything actually sends</h2>
              </div>
            </div>

            <div className="activity-list">
              {preparedDrafts.length > 0 ? (
                preparedDrafts.map((item) => (
                  <article className="activity-row" key={item.id}>
                    <div>
                      {renderNotificationMessage(item)}
                      <p>
                        {item.channel.toUpperCase()} to {item.audienceLabel}
                      </p>
                      {renderNotificationAction(item.actionLabel, item.actionUrl, item.id)}
                    </div>
                    <div className="activity-row-meta">
                      <span className="status-pill green">{item.targetType}</span>
                      <button
                        className="ghost-chip button-chip"
                        disabled={sendingDraftId === item.id}
                        onClick={async () => {
                          setSendingDraftId(item.id);

                          const result = await sendNotificationDraft(item.id, {
                            actorLabel: session.displayName,
                          });

                          setData((current) => {
                            if (!current) {
                              return current;
                            }

                            return {
                              ...current,
                              notificationDrafts: current.notificationDrafts.map((draft) =>
                                draft.id === result.draft.id ? result.draft : draft,
                              ),
                              notificationExecutions: [
                                result.execution,
                                ...current.notificationExecutions,
                              ],
                              activity: [
                                {
                                  id: `local-activity-notification-send-${result.execution.id}`,
                                  churchId: result.execution.churchId,
                                  type: "notification.sent",
                                  message: `Notification sent to ${result.execution.audienceLabel} by ${result.execution.actorLabel}.`,
                                  createdAt: result.execution.sentAt,
                                },
                                ...current.activity,
                              ],
                            };
                          });

                          setSendingDraftId(null);
                        }}
                        type="button"
                      >
                        {sendingDraftId === item.id ? "Sending..." : "Send now"}
                      </button>
                      <small>{formatDate(item.createdAt)}</small>
                    </div>
                  </article>
                ))
              ) : (
                <p className="empty-panel-message">
                  No reminders are queued yet. Prepare them from the serving plan or task queue.
                </p>
              )}
            </div>
          </article>

          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Execution log</p>
                <h2>What the operator already pushed out</h2>
              </div>
            </div>

            <div className="activity-list">
              {data.notificationExecutions.length > 0 ? (
                data.notificationExecutions.map((item) => (
                  <article className="activity-row" key={item.id}>
                    <div>
                      {renderNotificationMessage(item)}
                      <p>
                        {item.channel.toUpperCase()} to {item.audienceLabel} by {item.actorLabel}
                      </p>
                      <p>
                        Delivered via {item.provider} to {item.deliveryTarget}
                      </p>
                      <p>Provider ref: {item.providerReference}</p>
                      {renderNotificationAction(item.actionLabel, item.actionUrl, item.id)}
                    </div>
                    <div className="activity-row-meta">
                      <span className="status-pill cool">{item.status}</span>
                      <small>{formatDate(item.sentAt)}</small>
                    </div>
                  </article>
                ))
              ) : (
                <p className="empty-panel-message">
                  Nothing has been sent yet. Execute a prepared draft to populate the log.
                </p>
              )}
            </div>
          </article>

          <article className="detail-panel detail-panel-contrast">
            <div className="panel-head">
              <div>
                <p className="section-label">Notification candidates</p>
                <h2>What would deserve a ping next</h2>
              </div>
            </div>

            <div className="activity-list">
              {notificationPrep.map((item) => (
                <article className="activity-row" key={item.id}>
                  <div>
                    <h3>{item.label}</h3>
                    <p>{item.message}</p>
                  </div>
                  <span className={`status-pill ${item.tone}`}>{item.label}</span>
                </article>
              ))}
            </div>
          </article>

          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Feed controls</p>
                <h2>Filter noise before this becomes real notifications</h2>
              </div>
            </div>

            <div className="card-link-row">
              {(["all", "events", "assignments", "tasks", "teams", "notifications"] as const).map((filter) => (
                <button
                  className={`ghost-chip button-chip ${
                    activeFilter === filter ? "activity-filter-active" : ""
                  }`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter === "all" ? "All" : filter}
                </button>
              ))}
            </div>

            <div className="form-actions">
              <button
                className="secondary-button"
                disabled={isRefreshing}
                onClick={async () => {
                  setIsRefreshing(true);
                  const nextData = await loadDashboardData();
                  setData(nextData);
                  setLastLoadedAt(new Date().toISOString());
                  setIsRefreshing(false);
                }}
                type="button"
              >
                {isRefreshing ? "Refreshing..." : "Refresh feed"}
              </button>
              <p>{lastLoadedAt ? `Last loaded ${formatDate(lastLoadedAt)}` : "Not loaded yet"}</p>
            </div>
            <p className="detail-copy">
              This still uses a mock delivery adapter, but operators can now execute and audit the reminder flow here.
            </p>
          </article>

          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Activity feed</p>
                <h2>Recent operational movement</h2>
              </div>
              <span className="ghost-chip">{filteredActivity.length} item(s)</span>
            </div>

            <div className="activity-list">
              {filteredActivity.map((item) => (
                <article className="activity-row" key={item.id}>
                  <div>
                    <h3>{item.message}</h3>
                    <p>{item.type}</p>
                  </div>
                  <div className="activity-row-meta">
                    <span className={`status-pill ${activityTone(item.type)}`}>
                      {activityGroup(item.type)}
                    </span>
                    <small>{formatDate(item.createdAt)}</small>
                  </div>
                </article>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <article className="detail-stat">
      <p className="section-label">{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
