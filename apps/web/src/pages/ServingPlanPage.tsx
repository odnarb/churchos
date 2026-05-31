import { useEffect, useState, type FormEvent } from "react";

import type {
  Assignment,
  AssignmentCreateInput,
  NotificationChannel,
} from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import {
  createAssignment,
  createNotificationDraft,
  loadEventWorkspace,
  respondToAssignment,
  type EventWorkspaceData,
  updateAssignment,
} from "../lib/api";
import {
  notificationChannelGuides,
  notificationChannelOptions,
  truncateForChannel,
} from "../lib/notificationChannels";
import { personAudienceLabel, personDisplayLabel } from "../lib/people";
import type { OperatorSession } from "../lib/session";

interface ServingPlanPageProps {
  eventId: string;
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

export function ServingPlanPage({
  eventId,
  navigate,
  onSignOut,
  session,
}: ServingPlanPageProps) {
  const [data, setData] = useState<EventWorkspaceData | null>(null);
  const [createState, setCreateState] = useState<{
    error: string | null;
    status: "idle" | "saving";
  }>({
    status: "idle",
    error: null,
  });
  const [draft, setDraft] = useState({
    roleName: "",
    assigneeUserId: "",
    status: "unfilled" as Assignment["status"],
  });
  const [savingAssignmentId, setSavingAssignmentId] = useState<string | null>(null);
  const [preparingNotificationAssignmentId, setPreparingNotificationAssignmentId] = useState<string | null>(null);
  const [respondingAssignmentId, setRespondingAssignmentId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    void loadEventWorkspace(eventId).then((nextData) => {
      if (!cancelled) {
        setData(nextData);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [eventId]);

  if (!data) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">
              <img alt="" src="/churchOS-logo.png" />
            </span>
            <div>
              <p className="eyebrow">Serving plan</p>
              <p className="brand-caption">Loading staffing context…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  if (!data.event) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <main className="app-layout">
          <section className="detail-hero">
            <div className="detail-heading">
              <p className="section-label">Not found</p>
              <h1 className="app-title">Serving plan not found</h1>
              <p className="hero-text">
                There is no matching event in the current dataset for this serving plan.
              </p>
              <div className="hero-actions">
                <AppLink className="primary-button" href="/app" navigate={navigate}>
                  Return to dashboard
                </AppLink>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const gapCount = data.assignmentsForEvent.filter((item) => item.status === "unfilled").length;

  const onCreateAssignment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const roleName = draft.roleName.trim();
    const assigneeUserId = draft.assigneeUserId.trim();

    if (roleName.length === 0) {
      setCreateState({
        status: "idle",
        error: "Role name is required before adding an assignment.",
      });
      return;
    }

    if ((draft.status === "pending" || draft.status === "confirmed") && assigneeUserId.length === 0) {
      setCreateState({
        status: "idle",
        error: "Pending or confirmed roles need an assignee.",
      });
      return;
    }

    setCreateState({
      status: "saving",
      error: null,
    });

    const payload: AssignmentCreateInput = {
      roleName,
      assigneeUserId: assigneeUserId.length > 0 ? assigneeUserId : null,
      status: draft.status,
    };

    try {
      const result = await createAssignment(data.event.id, payload);

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          assignments: [...current.assignments, result.assignment],
          assignmentsForEvent: [...current.assignmentsForEvent, result.assignment],
          activity: [
            {
              id: `local-activity-assignment-${result.assignment.id}`,
              churchId: result.assignment.churchId,
              type: "assignment.created",
              message: `${result.assignment.roleName} added to the serving plan for ${current.event?.title ?? "event"}.`,
              createdAt: result.assignment.createdAt,
            },
            ...current.activity,
          ],
        };
      });

      setDraft({
        roleName: "",
        assigneeUserId: "",
        status: "unfilled",
      });
      setCreateState({
        status: "idle",
        error: null,
      });
    } catch {
      setCreateState({
        status: "idle",
        error: "Something went wrong while adding the role.",
      });
    }
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Serving Plan"
        navigate={navigate}
        onSignOut={onSignOut}
        rightSlot={
          <AppLink
            className="ghost-link"
            href={`/app/events/${data.event.id}`}
            navigate={navigate}
          >
            Open event detail
          </AppLink>
        }
        session={session}
      />

      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Serving coverage</p>
            <h1 className="app-title">{data.event.title}</h1>
            <p className="hero-text">
              Review role coverage, expose the gaps, and make the next staffing move without
              hunting through texts or spreadsheets.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Event time" value={formatDate(data.event.startsAt)} />
            <DetailStat label="Location" value={data.event.location} />
            <DetailStat label="Team" value={data.team?.name ?? "General"} />
            <DetailStat label="Coverage gaps" value={String(gapCount)} />
          </div>
        </section>

        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The serving plan is showing local demo data right now. Coverage changes and reminder prep here may not reflect the backend until the API is running again." />
        ) : null}

        <section className="detail-grid">
          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Add role</p>
                <h2>Create the next serving assignment</h2>
              </div>
            </div>

            <form className="detail-form" onSubmit={onCreateAssignment}>
              <label className="field">
                <span>Role name</span>
                <input
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      roleName: inputEvent.target.value,
                    }))
                  }
                  placeholder="Parking lead"
                  type="text"
                  value={draft.roleName}
                />
              </label>

              <label className="field">
                <span>Status</span>
                <select
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      status: inputEvent.target.value as Assignment["status"],
                    }))
                  }
                  value={draft.status}
                >
                  <option value="unfilled">Needs coverage</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                </select>
              </label>

              <label className="field field-full">
                <span>Assignee</span>
                <select
                  onChange={(inputEvent) =>
                    setDraft((current) => ({
                      ...current,
                      assigneeUserId: inputEvent.target.value,
                    }))
                  }
                  value={draft.assigneeUserId}
                >
                  <option value="">No assignee yet</option>
                  {data.people.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="form-actions">
                <button
                  className="primary-button"
                  disabled={createState.status === "saving"}
                  type="submit"
                >
                  {createState.status === "saving" ? "Adding role..." : "Add role"}
                </button>
                <p>
                  Start with unfilled when you are defining coverage needs before you know the
                  volunteer.
                </p>
              </div>

              {createState.error ? (
                <p className="form-error" role="alert">
                  {createState.error}
                </p>
              ) : null}
            </form>
          </article>

          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Assignments</p>
                <h2>Role-by-role coverage</h2>
              </div>
              <span className="ghost-chip">
                {data.assignmentsForEvent.length} roles in this plan
              </span>
            </div>

            <div className="serving-grid">
              {data.assignmentsForEvent.map((assignment) => (
                <AssignmentCard
                  assignment={assignment}
                  key={assignment.id}
                  onChange={async (nextAssignment) => {
                    setSavingAssignmentId(assignment.id);

                    const result = await updateAssignment(data.event!.id, assignment.id, nextAssignment);

                    setData((current) => {
                      if (!current) {
                        return current;
                      }

                      return {
                        ...current,
                        assignments: current.assignments.map((item) =>
                          item.id === result.assignment.id ? result.assignment : item,
                        ),
                        assignmentsForEvent: current.assignmentsForEvent.map((item) =>
                          item.id === result.assignment.id ? result.assignment : item,
                        ),
                      };
                    });

                    setSavingAssignmentId(null);
                  }}
                  onPrepareReminder={async (channel) => {
                    setPreparingNotificationAssignmentId(assignment.id);

                    const summary =
                      assignment.status === "pending"
                        ? `Reminder: ${assignment.roleName} is still pending for ${data.event!.title}.`
                        : `Reminder: ${assignment.roleName} is still unfilled for ${data.event!.title}.`;
                    const messageBody =
                      assignment.status === "pending"
                        ? `${assignment.roleName} for ${data.event!.title} is still waiting on confirmation. Please open the response page and confirm or decline this role.`
                        : `${assignment.roleName} for ${data.event!.title} is still unfilled. Open the response page to review coverage and lock in a volunteer before event day.`;
                    const limitedSummary = truncateForChannel(channel, summary, "subject");
                    const limitedBody = truncateForChannel(channel, messageBody, "body");

                    const result = await createNotificationDraft({
                      targetType: "assignment",
                      targetId: assignment.id,
                      channel,
                      audienceLabel:
                        assignment.status === "pending" && assignment.assigneeUserId
                          ? personAudienceLabel(data.people, assignment.assigneeUserId)
                          : `${data.team?.name ?? "Serving"} coordinators`,
                      summary: limitedSummary,
                      messageSubject:
                        channel === "push" || channel === "webhook" ? limitedSummary : null,
                      messageBody:
                        channel !== "email" && channel !== "sms" ? limitedBody : null,
                      emailSubject:
                        channel === "email"
                          ? truncateForChannel(
                              channel,
                              `churchOS serving: ${assignment.roleName}`,
                              "subject",
                            )
                          : null,
                      emailBody: channel === "email" ? limitedBody : null,
                      smsText: channel === "sms" ? limitedBody : null,
                      actionLabel: "Open response page",
                      actionUrl: `/respond/assignments/${assignment.id}`,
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

                    setPreparingNotificationAssignmentId(null);
                  }}
                  onRecordResponse={async (response) => {
                    setRespondingAssignmentId(assignment.id);

                    const result = await respondToAssignment(data.event!.id, assignment.id, {
                      response,
                      responderLabel: session.displayName,
                    });

                    setData((current) => {
                      if (!current) {
                        return current;
                      }

                      return {
                        ...current,
                        assignments: current.assignments.map((item) =>
                          item.id === result.assignment.id ? result.assignment : item,
                        ),
                        assignmentsForEvent: current.assignmentsForEvent.map((item) =>
                          item.id === result.assignment.id ? result.assignment : item,
                        ),
                        assignmentResponses: [result.response, ...current.assignmentResponses],
                        assignmentResponsesForEvent: [
                          result.response,
                          ...current.assignmentResponsesForEvent,
                        ],
                        activity: [
                          {
                            id: `local-activity-assignment-response-${result.response.id}`,
                            churchId: result.response.churchId,
                            type:
                              result.response.response === "confirmed"
                                ? "assignment.confirmed"
                                : "assignment.declined",
                            message:
                              result.response.response === "confirmed"
                                ? `${assignment.roleName} confirmed for ${data.event!.title} by ${result.response.responderLabel}.`
                                : `${assignment.roleName} declined for ${data.event!.title} by ${result.response.responderLabel}.`,
                            createdAt: result.response.respondedAt,
                          },
                          ...current.activity,
                        ],
                      };
                    });

                    setRespondingAssignmentId(null);
                  }}
                  people={data.people}
                  preparingNotification={preparingNotificationAssignmentId === assignment.id}
                  recentResponse={
                    data.assignmentResponsesForEvent.find(
                      (item) => item.assignmentId === assignment.id,
                    ) ?? null
                  }
                  responding={respondingAssignmentId === assignment.id}
                  saving={savingAssignmentId === assignment.id}
                />
              ))}
            </div>
          </article>

          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Response log</p>
                <h2>Recorded volunteer replies</h2>
              </div>
            </div>

            <div className="activity-list">
              {data.assignmentResponsesForEvent.length > 0 ? (
                data.assignmentResponsesForEvent.map((item) => {
                  const assignment =
                    data.assignmentsForEvent.find((entry) => entry.id === item.assignmentId) ?? null;

                  return (
                    <article className="activity-row" key={item.id}>
                      <div>
                        <h3>{assignment?.roleName ?? "Assignment response"}</h3>
                        <p>{`${item.response} by ${item.responderLabel}`}</p>
                      </div>
                      <div className="activity-row-meta">
                        <span
                          className={`status-pill ${
                            item.response === "confirmed" ? "cool" : "warm"
                          }`}
                        >
                          {item.response}
                        </span>
                        <small>{formatDate(item.respondedAt)}</small>
                      </div>
                    </article>
                  );
                })
              ) : (
                <p className="empty-panel-message">
                  No volunteer responses have been recorded for this event yet.
                </p>
              )}
            </div>
          </article>

          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Operator Focus</p>
                <h2>What needs attention first</h2>
              </div>
            </div>

            <ul className="detail-list">
              <li>{gapCount} role(s) currently unfilled</li>
              <li>Confirmed roles can stay out of the scramble</li>
              <li>Pending and unfilled roles are the real operational risk</li>
              <li>Next useful step: notification and confirmation actions</li>
            </ul>
          </article>

          <article className="detail-panel detail-panel-contrast">
            <div className="panel-head">
              <div>
                <p className="section-label">Operator note</p>
                <h2>Use roles to clarify coverage, not to mirror every conversation</h2>
              </div>
            </div>
            <p className="detail-copy">
              Keep the plan legible. Each role should represent a real ownership slot that matters
              on event day, not a text-thread fragment.
            </p>
            <ul className="detail-list">
              <li>Use unfilled roles to expose real gaps early.</li>
              <li>Switch to pending when a person is asked but not locked in.</li>
              <li>Use confirmed when the role is genuinely covered.</li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
}

function AssignmentCard({
  assignment,
  onChange,
  onPrepareReminder,
  onRecordResponse,
  people,
  preparingNotification,
  recentResponse,
  responding,
  saving,
}: {
  assignment: Assignment;
  onChange: (nextAssignment: {
    assigneeUserId: string | null;
    status: Assignment["status"];
  }) => Promise<void>;
  onPrepareReminder: (channel: NotificationChannel) => Promise<void>;
  onRecordResponse: (response: "confirmed" | "declined") => Promise<void>;
  people: EventWorkspaceData["people"];
  preparingNotification: boolean;
  recentResponse: EventWorkspaceData["assignmentResponsesForEvent"][number] | null;
  responding: boolean;
  saving: boolean;
}) {
  const [draftAssigneeUserId, setDraftAssigneeUserId] = useState(assignment.assigneeUserId ?? "");
  const [reminderChannel, setReminderChannel] = useState<NotificationChannel>("sms");
  const reminderGuide = notificationChannelGuides[reminderChannel];

  useEffect(() => {
    setDraftAssigneeUserId(assignment.assigneeUserId ?? "");
  }, [assignment.assigneeUserId]);

  const hasSelectedAssignee = draftAssigneeUserId.trim().length > 0;

  const label =
    assignment.status === "confirmed"
      ? "Confirmed"
      : assignment.status === "pending"
        ? "Pending"
        : "Needs coverage";

  return (
    <article className="assignment-card">
      <div className="assignment-card-head">
        <h3>{assignment.roleName}</h3>
        <span
          className={`status-pill ${
            assignment.status === "unfilled"
              ? "warm"
              : assignment.status === "confirmed"
                ? "cool"
                : "neutral"
          }`}
        >
          {label}
        </span>
      </div>
      <p>{personDisplayLabel(people, assignment.assigneeUserId)}</p>
      {recentResponse ? (
        <small>{`Last response: ${recentResponse.response} by ${recentResponse.responderLabel}`}</small>
      ) : null}
      <label className="field">
        <span>Assignee</span>
        <select
          onChange={(event) => setDraftAssigneeUserId(event.target.value)}
          value={draftAssigneeUserId}
        >
          <option value="">No assignee yet</option>
          {people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>
      </label>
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
      <div className="assignment-actions">
        <button
          className="ghost-chip button-chip"
          disabled={saving || !hasSelectedAssignee}
          onClick={() =>
            onChange({
              assigneeUserId: draftAssigneeUserId.length > 0 ? draftAssigneeUserId : null,
              status: "confirmed",
            })
          }
          type="button"
        >
          {saving ? "Saving..." : "Mark confirmed"}
        </button>
        <button
          className="ghost-chip button-chip"
          disabled={saving || !hasSelectedAssignee}
          onClick={() =>
            onChange({
              assigneeUserId: draftAssigneeUserId.length > 0 ? draftAssigneeUserId : null,
              status: "pending",
            })
          }
          type="button"
        >
          Mark pending
        </button>
        <button
          className="ghost-chip button-chip"
          disabled={saving}
          onClick={() =>
            onChange({
              assigneeUserId: null,
              status: "unfilled",
            })
          }
          type="button"
        >
          Needs coverage
        </button>
        {assignment.status !== "confirmed" ? (
          <button
            className="ghost-chip button-chip"
            disabled={preparingNotification || saving}
            onClick={() => void onPrepareReminder(reminderChannel)}
            type="button"
          >
            {preparingNotification ? "Preparing reminder..." : "Prepare reminder"}
          </button>
        ) : null}
        {assignment.status === "pending" && assignment.assigneeUserId ? (
          <>
            <button
              className="ghost-chip button-chip"
              disabled={responding || saving}
              onClick={() => void onRecordResponse("confirmed")}
              type="button"
            >
              {responding ? "Recording..." : "Record confirm"}
            </button>
            <button
              className="ghost-chip button-chip"
              disabled={responding || saving}
              onClick={() => void onRecordResponse("declined")}
              type="button"
            >
              {responding ? "Recording..." : "Record decline"}
            </button>
          </>
        ) : null}
      </div>
    </article>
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
