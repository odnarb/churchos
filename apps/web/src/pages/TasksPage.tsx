import { useEffect, useState, type FormEvent } from "react";

import type {
  NotificationChannel,
  Task,
  TaskCreateInput,
  TaskUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { createNotificationDraft, createTask, loadDashboardData, updateTask } from "../lib/api";
import {
  notificationChannelGuides,
  notificationChannelOptions,
  truncateForChannel,
} from "../lib/notificationChannels";
import type { DashboardData } from "../lib/demoData";
import { personAudienceLabel, personDisplayLabel } from "../lib/people";
import type { OperatorSession } from "../lib/session";

interface TasksPageProps {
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

function toDateTimeLocalValue(value: string | null) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60_000);

  return local.toISOString().slice(0, 16);
}

export function TasksPage({ navigate, onSignOut, session }: TasksPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [createState, setCreateState] = useState<{
    error: string | null;
    status: "idle" | "saving";
  }>({
    status: "idle",
    error: null,
  });
  const [draft, setDraft] = useState<{
    description: string;
    dueAt: string;
    eventId: string;
    title: string;
  }>({
    title: "",
    description: "",
    eventId: "",
    dueAt: "",
  });
  const [savingTaskId, setSavingTaskId] = useState<string | null>(null);
  const [preparingNotificationTaskId, setPreparingNotificationTaskId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    void loadDashboardData().then((nextData) => {
      if (!cancelled) {
        setData(nextData);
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
              <p className="eyebrow">Tasks</p>
              <p className="brand-caption">Loading follow-up queue…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const activeTasks = data.tasks.filter((task) => task.status !== "done");
  const blockedTaskCount = data.tasks.filter((task) => task.status === "blocked").length;

  const onCreateTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = draft.title.trim();
    const description = draft.description.trim();

    if (title.length === 0 || description.length === 0) {
      setCreateState({
        status: "idle",
        error: "Title and description are required before adding a task.",
      });
      return;
    }

    setCreateState({
      status: "saving",
      error: null,
    });

    const payload: TaskCreateInput = {
      title,
      description,
      eventId: draft.eventId.trim().length > 0 ? draft.eventId : null,
      dueAt: draft.dueAt.trim().length > 0 ? new Date(draft.dueAt).toISOString() : null,
    };

    try {
      const result = await createTask(payload);

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          tasks: [result.task, ...current.tasks],
        };
      });

      setDraft({
        title: "",
        description: "",
        eventId: "",
        dueAt: "",
      });
      setCreateState({
        status: "idle",
        error: null,
      });
    } catch {
      setCreateState({
        status: "idle",
        error: "Something went wrong while adding the task.",
      });
    }
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Task Queue"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Follow-Up Queue</p>
            <h1 className="app-title">Everything that still needs movement.</h1>
            <p className="hero-text">
              This view keeps the operator focused on open work across events and ministries,
              instead of relying on memory and scattered reminders.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Active tasks" value={String(activeTasks.length)} />
            <DetailStat label="Blocked tasks" value={String(blockedTaskCount)} />
            <DetailStat label="Events represented" value={String(data.events.length)} />
            <DetailStat label="Source" value={data.source === "mock-api" ? "Live mock" : "Demo"} />
          </div>
        </section>

        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The task queue is showing local demo data right now. New tasks or status changes here may not reflect the backend until the API is running again." />
        ) : null}

        <section className="detail-grid">
          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Create task</p>
                <h2>Add a follow-up item without leaving the queue</h2>
              </div>
            </div>

            <form className="detail-form" onSubmit={onCreateTask}>
              <label className="field">
                <span>Title</span>
                <input
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      title: event.target.value,
                    }))
                  }
                  placeholder="Call prayer request family"
                  type="text"
                  value={draft.title}
                />
              </label>

              <label className="field field-full">
                <span>Description</span>
                <textarea
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Clarify the next action and who should move it forward."
                  rows={4}
                  value={draft.description}
                />
              </label>

              <label className="field">
                <span>Related event</span>
                <select
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      eventId: event.target.value,
                    }))
                  }
                  value={draft.eventId}
                >
                  <option value="">No linked event</option>
                  {data.events.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Due at</span>
                <input
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      dueAt: event.target.value,
                    }))
                  }
                  type="datetime-local"
                  value={draft.dueAt}
                />
              </label>

              <div className="form-actions">
                <button
                  className="primary-button"
                  disabled={createState.status === "saving"}
                  type="submit"
                >
                  {createState.status === "saving" ? "Adding task..." : "Add follow-up task"}
                </button>
                <p>
                  New tasks default to <strong>open</strong> and will persist when the mock API is
                  running.
                </p>
              </div>

              {createState.error ? (
                <p className="form-error" role="alert">
                  {createState.error}
                </p>
              ) : null}
            </form>
          </article>

          <article className="detail-panel detail-panel-contrast">
            <div className="panel-head">
              <div>
                <p className="section-label">Operator note</p>
                <h2>Use the queue to stop handoff loss</h2>
              </div>
            </div>
            <p className="detail-copy">
              The important discipline here is turning fuzzy reminders into concrete work objects
              while the context is still fresh.
            </p>
            <ul className="detail-list">
              <li>Link a task to an event when it belongs to a specific gathering.</li>
              <li>Leave the event blank when the work is broader church follow-up.</li>
              <li>Use due dates sparingly so urgency still means something.</li>
            </ul>
          </article>

          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Tasks</p>
                <h2>Open and blocked follow-up</h2>
              </div>
            </div>

            <div className="task-list">
              {activeTasks.map((task) => (
                <TaskCard
                  events={data.events}
                  eventTitle={data.events.find((item) => item.id === task.eventId)?.title ?? null}
                  key={task.id}
                  navigate={navigate}
                  onPrepareReminder={async (channel) => {
                    setPreparingNotificationTaskId(task.id);

                    const summary =
                      task.status === "blocked"
                        ? `Reminder: ${task.title} is blocked and needs operator attention.`
                        : `Reminder: ${task.title} is still open and needs movement.`;
                    const messageBody =
                      task.status === "blocked"
                        ? `${task.title} is currently blocked.${task.description ? ` Context: ${task.description}` : ""} Please review the blocker and move the task forward.`
                        : `${task.title} is still open in churchOS.${task.description ? ` Context: ${task.description}` : ""} Please take the next action and update the queue.`;
                    const limitedSummary = truncateForChannel(channel, summary, "subject");
                    const limitedBody = truncateForChannel(channel, messageBody, "body");

                    const result = await createNotificationDraft({
                      targetType: "task",
                      targetId: task.id,
                      channel,
                      audienceLabel: personAudienceLabel(data.people, task.ownerUserId),
                      summary: limitedSummary,
                      messageSubject:
                        channel === "push" || channel === "webhook" ? limitedSummary : null,
                      messageBody:
                        channel !== "email" && channel !== "sms" ? limitedBody : null,
                      emailSubject:
                        channel === "email"
                          ? truncateForChannel(channel, `churchOS follow-up: ${task.title}`, "subject")
                          : null,
                      emailBody: channel === "email" ? limitedBody : null,
                      smsText: channel === "sms" ? limitedBody : null,
                      actionLabel: null,
                      actionUrl: null,
                    });

                    setData((current) => {
                      if (!current) {
                        return current;
                      }

                      return {
                        ...current,
                        notificationDrafts: [result.draft, ...current.notificationDrafts],
                        activity: [
                          {
                            id: `local-activity-notification-${result.draft.id}`,
                            churchId: result.draft.churchId,
                            type: "notification.prepared",
                            message: `Notification draft prepared for ${result.draft.audienceLabel}.`,
                            createdAt: result.draft.createdAt,
                          },
                          ...current.activity,
                        ],
                      };
                    });

                    setPreparingNotificationTaskId(null);
                  }}
                  onChange={async (payload) => {
                    setSavingTaskId(task.id);

                    const result = await updateTask(task.id, payload);

                    setData((current) => {
                      if (!current) {
                        return current;
                      }

                      return {
                        ...current,
                        tasks: current.tasks.map((item) =>
                          item.id === result.task.id ? result.task : item,
                        ),
                      };
                    });

                    setSavingTaskId(null);
                  }}
                  ownerLabel={personDisplayLabel(data.people, task.ownerUserId)}
                  preparingNotification={preparingNotificationTaskId === task.id}
                  saving={savingTaskId === task.id}
                  task={task}
                />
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

function TaskCard({
  events,
  eventTitle,
  navigate,
  onChange,
  onPrepareReminder,
  ownerLabel,
  preparingNotification,
  saving,
  task,
}: {
  events: Array<{ id: string; title: string }>;
  eventTitle: string | null;
  navigate: (pathname: string) => void;
  onChange: (payload: TaskUpdateInput) => Promise<void>;
  onPrepareReminder: (channel: NotificationChannel) => Promise<void>;
  ownerLabel: string;
  preparingNotification: boolean;
  saving: boolean;
  task: Task;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [reminderChannel, setReminderChannel] = useState<NotificationChannel>("email");
  const reminderGuide = notificationChannelGuides[reminderChannel];
  const [draft, setDraft] = useState({
    title: task.title,
    description: task.description,
    eventId: task.eventId ?? "",
    dueAt: toDateTimeLocalValue(task.dueAt),
    status: task.status,
  });

  useEffect(() => {
    setDraft({
      title: task.title,
      description: task.description,
      eventId: task.eventId ?? "",
      dueAt: toDateTimeLocalValue(task.dueAt),
      status: task.status,
    });
  }, [task]);

  return (
    <article className="task-card">
      <div className="task-card-head">
        <div>
          <h3>{task.title}</h3>
          <p>{eventTitle ?? "No event linked"}</p>
        </div>
        <span className={`status-pill ${task.status === "blocked" ? "warm" : "neutral"}`}>
          {task.status}
        </span>
      </div>
      <p>{task.description}</p>
      <small>{`Owner: ${ownerLabel}`}</small>
      <label className="field">
        <span>Reminder channel</span>
        <select
          onChange={(event) => setReminderChannel(event.target.value as NotificationChannel)}
          value={reminderChannel}
        >
          {notificationChannelOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <small>{`${reminderGuide.note}${reminderGuide.bodyLimit ? ` Body limit ${reminderGuide.bodyLimit} chars.` : ""}`}</small>
      </label>
      {isEditing ? (
        <form
          className="detail-form"
          onSubmit={async (event) => {
            event.preventDefault();

            const title = draft.title.trim();
            const description = draft.description.trim();

            if (title.length === 0 || description.length === 0) {
              return;
            }

            await onChange({
              title,
              description,
              eventId: draft.eventId.trim().length > 0 ? draft.eventId : null,
              dueAt: draft.dueAt.trim().length > 0 ? new Date(draft.dueAt).toISOString() : null,
              status: draft.status,
            });
            setIsEditing(false);
          }}
        >
          <label className="field">
            <span>Title</span>
            <input
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
              type="text"
              value={draft.title}
            />
          </label>
          <label className="field">
            <span>Status</span>
            <select
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  status: event.target.value as Task["status"],
                }))
              }
              value={draft.status}
            >
              <option value="open">Open</option>
              <option value="blocked">Blocked</option>
              <option value="done">Done</option>
            </select>
          </label>
          <label className="field field-full">
            <span>Description</span>
            <textarea
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              rows={3}
              value={draft.description}
            />
          </label>
          <label className="field">
            <span>Related event</span>
            <select
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  eventId: event.target.value,
                }))
              }
              value={draft.eventId}
            >
              <option value="">No linked event</option>
              {events.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Due at</span>
            <input
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  dueAt: event.target.value,
                }))
              }
              type="datetime-local"
              value={draft.dueAt}
            />
          </label>
          <div className="form-actions">
            <button className="primary-button" disabled={saving} type="submit">
              {saving ? "Saving..." : "Save task"}
            </button>
            <button
              className="secondary-button"
              disabled={saving}
              onClick={() => {
                setDraft({
                  title: task.title,
                  description: task.description,
                  eventId: task.eventId ?? "",
                  dueAt: toDateTimeLocalValue(task.dueAt),
                  status: task.status,
                });
                setIsEditing(false);
              }}
              type="button"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}
      <div className="card-link-row">
        {task.eventId ? (
          <AppLink className="inline-link" href={`/app/events/${task.eventId}`} navigate={navigate}>
            Open event
          </AppLink>
        ) : null}
        <button
          className="ghost-chip button-chip"
          disabled={saving}
          onClick={() =>
            onChange({
              title: task.title,
              description: task.description,
              eventId: task.eventId,
              dueAt: task.dueAt,
              status: task.status === "done" ? "open" : "done",
            })
          }
          type="button"
        >
          {saving ? "Saving..." : task.status === "done" ? "Reopen" : "Mark done"}
        </button>
        <button
          className="ghost-chip button-chip"
          disabled={preparingNotification || saving}
          onClick={() => void onPrepareReminder(reminderChannel)}
          type="button"
        >
          {preparingNotification ? "Preparing reminder..." : "Prepare reminder"}
        </button>
        <button
          className="ghost-chip button-chip"
          disabled={saving}
          onClick={() => setIsEditing((current) => !current)}
          type="button"
        >
          {isEditing ? "Close editor" : "Edit task"}
        </button>
        <span className="ghost-chip">{task.dueAt ? `Due ${formatDate(task.dueAt)}` : "No due date"}</span>
      </div>
    </article>
  );
}
