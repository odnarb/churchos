import { useEffect, useState } from "react";

import type { Assignment, Event, Task, Team } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { createTask, loadDashboardData, updateAssignment } from "../lib/api";
import type { ActivityItem, DashboardData } from "../lib/demoData";
import { personDisplayLabel } from "../lib/people";
import type { OperatorSession } from "../lib/session";

interface DashboardPageProps {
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

function findAssignmentsForEvent(eventId: string, assignments: Assignment[]) {
  return assignments.filter((item) => item.eventId === eventId);
}

function eventGapCount(eventId: string, assignments: Assignment[]) {
  return findAssignmentsForEvent(eventId, assignments).filter(
    (item) => item.status === "unfilled",
  ).length;
}

function dueTaskCount(tasks: Task[]) {
  return tasks.filter((item) => item.status !== "done").length;
}

function coverageGapCount(assignments: Assignment[]) {
  return assignments.filter((item) => item.status === "unfilled").length;
}

function assignmentStatusLabel(assignment: Assignment) {
  return assignment.status === "unfilled"
    ? "Open"
    : assignment.status === "confirmed"
      ? "Confirmed"
      : "Pending";
}

export function DashboardPage({ navigate, onSignOut, session }: DashboardPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [savingAssignmentId, setSavingAssignmentId] = useState<string | null>(null);
  const [creatingTaskAssignmentId, setCreatingTaskAssignmentId] = useState<string | null>(null);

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
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Loading the command center…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const gapCount = coverageGapCount(data.assignments);
  const openTaskCount = dueTaskCount(data.tasks);
  const nextEvent = data.events[0];
  const priorityItems = [
    gapCount > 0
      ? `${gapCount} serving role${gapCount === 1 ? "" : "s"} still need coverage.`
      : "No open serving gaps in the current demo data.",
    openTaskCount > 0
      ? `${openTaskCount} follow-up task${openTaskCount === 1 ? "" : "s"} still need motion.`
      : "No active follow-up tasks are waiting.",
    nextEvent
      ? `${nextEvent.title} is the next event to review.`
      : "No upcoming event is loaded.",
  ];
  const peopleAttentionItems = [
    data.families[0]
      ? `${data.families[0].displayName} needs a welcome follow-up.`
      : "No family follow-up signal is loaded yet.",
    data.assignmentResponses.some((item) => item.response === "declined")
      ? "A volunteer declined a serving role and needs reassignment."
      : "No recent serving declines are loaded.",
    data.tasks.find((task) => task.status === "blocked")?.title ??
      "No blocked pastoral follow-up is loaded.",
  ];

  const onQuickAssign = async (event: Event, assignment: Assignment) => {
    const teamPeople = data.people.filter((person) => person.teamIds.includes(event.teamId));
    const fallbackPerson = data.people[0] ?? null;
    const nextAssignee =
      teamPeople.find((person) => person.id !== assignment.assigneeUserId) ??
      teamPeople[0] ??
      fallbackPerson;

    if (!nextAssignee) {
      return;
    }

    setSavingAssignmentId(assignment.id);

    try {
      const result = await updateAssignment(event.id, assignment.id, {
        assigneeUserId: nextAssignee.id,
        status: "pending",
      });

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          assignments: current.assignments.map((item) =>
            item.id === assignment.id ? result.assignment : item,
          ),
          activity: [
            {
              id: `local-activity-assign-${assignment.id}-${Date.now()}`,
              churchId: result.assignment.churchId,
              type: "assignment.pending",
              message: `${result.assignment.roleName} moved to ${nextAssignee.name} for follow-up.`,
              createdAt: new Date().toISOString(),
            },
            ...current.activity,
          ],
        };
      });
    } finally {
      setSavingAssignmentId(null);
    }
  };

  const onToggleAssignmentStatus = async (event: Event, assignment: Assignment) => {
    const nextStatus = assignment.status === "confirmed" ? "unfilled" : "confirmed";
    const assigneeUserId =
      nextStatus === "confirmed"
        ? assignment.assigneeUserId ?? data.people.find((person) => person.teamIds.includes(event.teamId))?.id ?? null
        : null;

    setSavingAssignmentId(assignment.id);

    try {
      const result = await updateAssignment(event.id, assignment.id, {
        assigneeUserId,
        status: nextStatus,
      });

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          assignments: current.assignments.map((item) =>
            item.id === assignment.id ? result.assignment : item,
          ),
          activity: [
            {
              id: `local-activity-status-${assignment.id}-${Date.now()}`,
              churchId: result.assignment.churchId,
              type:
                nextStatus === "confirmed" ? "assignment.confirmed" : "assignment.unfilled",
              message:
                nextStatus === "confirmed"
                  ? `${result.assignment.roleName} is now marked confirmed.`
                  : `${result.assignment.roleName} has been reopened.`,
              createdAt: new Date().toISOString(),
            },
            ...current.activity,
          ],
        };
      });
    } finally {
      setSavingAssignmentId(null);
    }
  };

  const onCreateFollowUpTask = async (event: Event, assignment: Assignment) => {
    setCreatingTaskAssignmentId(assignment.id);

    try {
      const result = await createTask({
        title: `Fill ${assignment.roleName} for ${event.title}`,
        description: `Follow up with team leads and lock coverage for ${assignment.roleName}.`,
        dueAt: event.startsAt,
        eventId: event.id,
      });

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          tasks: [result.task, ...current.tasks],
          activity: [
            {
              id: `local-activity-task-${assignment.id}-${Date.now()}`,
              churchId: result.task.churchId,
              type: "task.created",
              message: `Follow-up task created for ${assignment.roleName}.`,
              createdAt: result.task.createdAt,
            },
            ...current.activity,
          ],
        };
      });
    } finally {
      setCreatingTaskAssignmentId(null);
    }
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="churchOS Operator Portal"
        navigate={navigate}
        onSignOut={onSignOut}
        rightSlot={
          <AppLink className="ghost-link" href="/" navigate={navigate}>
            Public landing
          </AppLink>
        }
        session={session}
      />

      <main className="app-layout">
        <section className="dashboard-hero">
          <div className="dashboard-heading">
            <p className="section-label">Dashboard</p>
            <h1 className="app-title">Good morning, {session.displayName.split(" ")[0]}</h1>
            <p className="hero-text">
              Here's what's happening this week, and who could use a little extra care.
            </p>
          </div>

          <div className="metric-grid">
            <MetricCard label="Upcoming events" value={String(data.events.length)} tone="neutral" />
            <MetricCard
              label="Volunteer coverage"
              value={`${data.assignments.length === 0 ? 100 : Math.round(((data.assignments.length - gapCount) / data.assignments.length) * 100)}%`}
              tone={gapCount > 0 ? "warm" : "cool"}
            />
            <MetricCard
              label="Care follow-ups"
              value={String(openTaskCount)}
              tone={openTaskCount > 0 ? "cool" : "neutral"}
            />
            <MetricCard
              label="New families"
              value={String(data.families.length)}
              tone="green"
            />
          </div>
        </section>

        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The operator dashboard is showing local demo data right now. Changes here may not reflect the real API until the backend is running again." />
        ) : null}

        <section className="dashboard-grid">
          <article className="dashboard-panel dashboard-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Operator Priorities</p>
                <h2>Start here before opening another screen</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/activity" navigate={navigate}>
                Review changes
              </AppLink>
            </div>

            <div className="task-list">
              {priorityItems.map((item) => (
                <div className="task-card" key={item}>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="dashboard-panel dashboard-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">People Requiring Attention</p>
                <h2>Make sure no one falls through the cracks</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/people" navigate={navigate}>
                People
              </AppLink>
            </div>

            <div className="task-list">
              {peopleAttentionItems.map((item) => (
                <div className="task-card attention-card" key={item}>
                  <p>{item}</p>
                  <span className="status-pill warm">Review</span>
                </div>
              ))}
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Calendar Snapshot</p>
                <h2>Upcoming events</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/calendar" navigate={navigate}>
                {nextEvent ? formatDate(nextEvent.startsAt) : "No events"}
              </AppLink>
            </div>

            <div className="event-stack">
              {data.events.map((event) => (
                <EventCard
                  key={event.id}
                  assignments={data.assignments}
                  event={event}
                  navigate={navigate}
                  team={data.teams.find((item) => item.id === event.teamId) ?? null}
                />
              ))}
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Serving Board</p>
                <h2>Line up the week role by role</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/serving" navigate={navigate}>
                {gapCount} open roles
              </AppLink>
            </div>

            <div className="serving-board-list">
              {data.events.map((event) => (
                <ServingBoardCard
                  key={event.id}
                  assignments={findAssignmentsForEvent(event.id, data.assignments)}
                  event={event}
                  navigate={navigate}
                  onCreateFollowUpTask={onCreateFollowUpTask}
                  onQuickAssign={onQuickAssign}
                  onToggleAssignmentStatus={onToggleAssignmentStatus}
                  people={data.people}
                  savingAssignmentId={savingAssignmentId}
                  creatingTaskAssignmentId={creatingTaskAssignmentId}
                  team={data.teams.find((item) => item.id === event.teamId) ?? null}
                />
              ))}
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Follow-Up Queue</p>
                <h2>Tasks that still need motion</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/tasks" navigate={navigate}>
                {openTaskCount} active
              </AppLink>
            </div>

            <div className="task-list">
              {data.tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Activity</p>
                <h2>Recent updates</h2>
              </div>
              <AppLink className="ghost-chip" href="/app/activity" navigate={navigate}>
                {data.activity.length} items
              </AppLink>
            </div>

            <div className="activity-list">
              {data.activity.map((item) => (
                <ActivityRow key={item.id} item={item} />
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function MetricCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "warm" | "cool" | "neutral" | "green";
}) {
  return (
    <article className={`metric-card ${tone}`}>
      <p className="section-label">{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

function EventCard({
  assignments,
  event,
  navigate,
  team,
}: {
  assignments: Assignment[];
  event: Event;
  navigate: (pathname: string) => void;
  team: Team | null;
}) {
  const gapCount = eventGapCount(event.id, assignments);

  return (
    <article className="event-card">
      <div className="event-card-head">
        <div>
          <h3>{event.title}</h3>
          <p>{formatDate(event.startsAt)}</p>
        </div>
        <span className={gapCount > 0 ? "status-pill warm" : "status-pill cool"}>
          {gapCount > 0 ? `${gapCount} gap${gapCount === 1 ? "" : "s"}` : "Covered"}
        </span>
      </div>
      <p className="event-card-meta">{team ? `${team.name} team` : "General coordination"}</p>
      <p className="event-card-location">{event.location}</p>
      <p className="event-card-notes">{event.notes}</p>
      <div className="card-link-row">
        <AppLink className="inline-link" href={`/app/events/${event.id}`} navigate={navigate}>
          Open event detail
        </AppLink>
        <AppLink className="inline-link" href={`/app/serving/${event.id}`} navigate={navigate}>
          Open serving plan
        </AppLink>
      </div>
    </article>
  );
}

function ServingBoardCard({
  creatingTaskAssignmentId,
  assignments,
  event,
  navigate,
  onCreateFollowUpTask,
  onQuickAssign,
  onToggleAssignmentStatus,
  people,
  savingAssignmentId,
  team,
}: {
  creatingTaskAssignmentId: string | null;
  assignments: Assignment[];
  event: Event;
  navigate: (pathname: string) => void;
  onCreateFollowUpTask: (event: Event, assignment: Assignment) => Promise<void>;
  onQuickAssign: (event: Event, assignment: Assignment) => Promise<void>;
  onToggleAssignmentStatus: (event: Event, assignment: Assignment) => Promise<void>;
  people: DashboardData["people"];
  savingAssignmentId: string | null;
  team: Team | null;
}) {
  const gapCount = assignments.filter((item) => item.status === "unfilled").length;

  return (
    <article className="event-card serving-board-card">
      <div className="event-card-head">
        <div>
          <h3>{event.title}</h3>
          <p>{formatDate(event.startsAt)}</p>
        </div>
        <span className={gapCount > 0 ? "status-pill warm" : "status-pill cool"}>
          {gapCount > 0 ? `${gapCount} open` : "Ready"}
        </span>
      </div>
      <p className="event-card-meta">{team ? `${team.name} team` : "Shared coordination"}</p>
      <div className="serving-role-list">
        {assignments.map((assignment) => (
          <article key={assignment.id} className="serving-role-row">
            <div>
              <h3>{assignment.roleName}</h3>
              <p>{personDisplayLabel(people, assignment.assigneeUserId)}</p>
            </div>
            <div className="serving-role-meta">
              <span
                className={`status-pill ${assignment.status === "unfilled" ? "warm" : assignment.status === "confirmed" ? "green" : "neutral"}`}
              >
                {assignmentStatusLabel(assignment)}
              </span>
              <div className="assignment-actions">
                <button
                  className="button-chip ghost-chip"
                  disabled={savingAssignmentId === assignment.id}
                  onClick={() => void onQuickAssign(event, assignment)}
                  type="button"
                >
                  {savingAssignmentId === assignment.id && assignment.status !== "confirmed"
                    ? "Saving..."
                    : "Assign"}
                </button>
                <button
                  className="button-chip ghost-chip"
                  disabled={savingAssignmentId === assignment.id}
                  onClick={() => void onToggleAssignmentStatus(event, assignment)}
                  type="button"
                >
                  {assignment.status === "confirmed" ? "Reopen" : "Confirm"}
                </button>
                <button
                  className="button-chip ghost-chip"
                  disabled={creatingTaskAssignmentId === assignment.id}
                  onClick={() => void onCreateFollowUpTask(event, assignment)}
                  type="button"
                >
                  {creatingTaskAssignmentId === assignment.id ? "Creating..." : "Task"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="card-link-row">
        <AppLink className="inline-link" href={`/app/serving/${event.id}`} navigate={navigate}>
          Open serving plan
        </AppLink>
        <AppLink className="inline-link" href={`/app/events/${event.id}`} navigate={navigate}>
          Open event detail
        </AppLink>
      </div>
    </article>
  );
}

function AssignmentRow({
  assignment,
  assigneeLabel,
}: {
  assignment: Assignment;
  assigneeLabel: string;
}) {
  const statusLabel =
    assignment.status === "unfilled"
      ? "Unfilled"
      : assignment.status === "confirmed"
        ? "Confirmed"
        : "Pending";

  return (
    <article className="assignment-row">
      <div>
        <h3>{assignment.roleName}</h3>
        <p>{assigneeLabel}</p>
      </div>
      <span className={`status-pill ${assignment.status === "unfilled" ? "warm" : "cool"}`}>
        {statusLabel}
      </span>
    </article>
  );
}

function TaskCard({ task }: { task: Task }) {
  return (
    <article className="task-card">
      <div className="task-card-head">
        <h3>{task.title}</h3>
        <span className={`status-pill ${task.status === "blocked" ? "warm" : "neutral"}`}>
          {task.status}
        </span>
      </div>
      <p>{task.description}</p>
      <small>{task.dueAt ? `Due ${formatDate(task.dueAt)}` : "No due date"}</small>
    </article>
  );
}

function ActivityRow({ item }: { item: ActivityItem }) {
  return (
    <article className="activity-row">
      <div>
        <h3>{item.message}</h3>
        <p>{item.type}</p>
      </div>
      <small>{formatDate(item.createdAt)}</small>
    </article>
  );
}
