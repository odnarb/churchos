import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuCircleAlert,
  LuCircleCheck,
  LuClock,
  LuEllipsis,
  LuHandHeart,
  LuHeartHandshake,
  LuPlus,
  LuRotateCcw,
  LuTrendingUp,
  LuUserCheck,
  LuUserPlus,
  LuX,
} from "react-icons/lu";

import { AppLink } from "../components/AppLink";
import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { loadDashboardData } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";

interface DashboardPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

type AttentionResolution =
  | { label: string; type: "snoozed" }
  | { label: string; type: "assigned" }
  | { label: string; type: "dismissed" };

type ResolvedAttentionItem = {
  from: "people" | "tasks";
  resolution: AttentionResolution;
  subtitle: string;
  title: string;
};

type DashboardEventItem = {
  date: string;
  day: string;
  href: string;
  id: string;
  meta: string;
  status: string;
  tone: "green" | "warm";
  title: string;
};

export function DashboardPage({ navigate, onSignOut, session }: DashboardPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [resolvedItems, setResolvedItems] = useState<Record<string, ResolvedAttentionItem>>({});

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
            <span className="brand-mark">
              <img alt="" src="/churchOS-logo.png" />
            </span>
            <div>
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Loading the command center…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());
  const thisWeekItems: DashboardEventItem[] = [
    {
      id: "figma-midweek-prayer",
      day: "Wed",
      date: "30",
      title: "Midweek Prayer",
      meta: "6:30 PM · Pastor Mike",
      status: "Staffed",
      tone: "green",
      href: "/app/calendar",
    },
    {
      id: "figma-youth-night",
      day: "Thu",
      date: "01",
      title: "Youth Night",
      meta: "7:00 PM · Sarah K.",
      status: "1 gap",
      tone: "warm",
      href: "/app/calendar",
    },
    {
      id: "figma-setup-crew",
      day: "Sat",
      date: "03",
      title: "Setup Crew",
      meta: "8:00 AM · Tom R.",
      status: "2 gaps",
      tone: "warm",
      href: "/app/calendar",
    },
    {
      id: "figma-sunday-9",
      day: "Sun",
      date: "04",
      title: "Sunday Service — 9 AM",
      meta: "9:00 AM · Pastor Reese",
      status: "Staffed",
      tone: "green",
      href: "/app/calendar",
    },
    {
      id: "figma-sunday-11",
      day: "Sun",
      date: "04",
      title: "Sunday Service — 11 AM",
      meta: "11:00 AM · Pastor Reese",
      status: "Staffed",
      tone: "green",
      href: "/app/calendar",
    },
  ];
  const priorityItems = [
    {
      id: "hwang-family",
      icon: LuHeartHandshake,
      tone: "rose",
      title: "Follow up with the Hwang family",
      subtitle: "Visited Sunday · 3 days ago",
    },
    {
      id: "setup-crew",
      icon: LuCircleAlert,
      tone: "amber",
      title: "Setup Crew needs 2 volunteers",
      subtitle: "Saturday · 8:00 AM",
    },
    {
      id: "marlene",
      icon: LuHeartHandshake,
      tone: "rose",
      title: "Check on Marlene (recovering)",
      subtitle: "Owner: Pastor Mike · Due today",
    },
    {
      id: "greeters",
      icon: LuHandHeart,
      tone: "amber",
      title: "Confirm Greeters team for Sunday",
      subtitle: "1 unconfirmed",
    },
  ] as const;
  const peopleAttentionItems = [
    {
      id: "daniels-family",
      tone: "rose",
      title: "The Daniels Family",
      subtitle: "Visitor not yet contacted · Visited Apr 27",
    },
    {
      id: "daniel-p",
      tone: "amber",
      title: "Daniel P.",
      subtitle: "Declined serving twice in a row · Greeter — May 4 & May 11",
    },
    {
      id: "patel-family",
      tone: "amber",
      title: "The Patel Family",
      subtitle: "Absent 3 Sundays · Last seen Apr 6",
    },
    {
      id: "marlene-okafor",
      tone: "rose",
      title: "Marlene Okafor",
      subtitle: "Prayer request overdue follow-up · 2 days past due",
    },
  ] as const;
  const visiblePriorityItems = priorityItems.filter((item) => !resolvedItems[`tasks:${item.id}`]);
  const visiblePeopleItems = peopleAttentionItems.filter((item) => !resolvedItems[`people:${item.id}`]);
  const resolvedEntries = Object.entries(resolvedItems);
  const resolveAttentionItem = (
    from: "people" | "tasks",
    item: { id: string; subtitle: string; title: string },
    resolution: AttentionResolution,
  ) => {
    setResolvedItems((current) => ({
      ...current,
      [`${from}:${item.id}`]: {
        from,
        resolution,
        subtitle: item.subtitle,
        title: item.title,
      },
    }));
  };
  const undoResolution = (id: string) => {
    setResolvedItems((current) => {
      const { [id]: _removed, ...next } = current;

      return next;
    });
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="churchOS Operator Portal"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />

      <main className="app-layout">
        <section className="dashboard-hero">
          <div className="dashboard-heading">
            <p className="section-label">{today}</p>
            <h1 className="app-title">Good morning, {session.displayName.split(" ")[0]}</h1>
            <p className="hero-text">
              Here's what's happening this week — and who could use a little extra care.
            </p>
          </div>

          <section className="ministry-health" aria-labelledby="ministry-health-heading">
            <div className="dashboard-section-title">
              <LuTrendingUp aria-hidden="true" />
              <h2 id="ministry-health-heading">Ministry health</h2>
            </div>
            <div className="metric-grid">
              <MetricCard label="Upcoming events" sub="this week" value="6" tone="neutral" />
              <MetricCard
                label="Volunteer coverage"
                sub="3 gaps to fill"
                value="82%"
                tone="warm"
              />
              <MetricCard
                label="Care follow-ups"
                sub="2 overdue"
                value="5"
                tone="rose"
              />
              <MetricCard
                label="New families"
                sub="last 30 days"
                value="2"
                tone="green"
              />
            </div>
          </section>
        </section>

        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The operator dashboard is showing local demo data right now. Changes here may not reflect the real API until the backend is running again." />
        ) : null}

        <section className="dashboard-top-row">
          <article className="dashboard-panel dashboard-this-week-panel">
            <div className="panel-head">
              <h2>This week</h2>
              <AppLink className="section-link" href="/app/calendar" navigate={navigate}>
                Calendar
                <LuArrowRight aria-hidden="true" />
              </AppLink>
            </div>

            <div className="event-stack">
              {thisWeekItems.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  navigate={navigate}
                />
              ))}
            </div>
          </article>

          <article className="dashboard-panel dashboard-attention-panel">
            <div className="panel-head">
              <h2>Needs your attention</h2>
              <AppLink className="section-link" href="/app/care" navigate={navigate}>
                Care
                <LuArrowRight aria-hidden="true" />
              </AppLink>
            </div>

            <div className="task-list">
              {visiblePriorityItems.map((item) => (
                <AttentionItem
                  icon={item.icon}
                  key={item.title}
                  onResolve={(resolution) => resolveAttentionItem("tasks", item, resolution)}
                  subtitle={item.subtitle}
                  title={item.title}
                  tone={item.tone}
                />
              ))}
              {visiblePriorityItems.length === 0 ? (
                <p className="attention-empty">All clear — you're caught up.</p>
              ) : null}
            </div>
          </article>
        </section>

        <section className="dashboard-people-section">
          <div className="panel-head">
            <div className="dashboard-section-title">
              <LuUserPlus aria-hidden="true" />
              <h2>People requiring attention</h2>
            </div>
            <AppLink className="section-link" href="/app/people" navigate={navigate}>
              People
              <LuArrowRight aria-hidden="true" />
            </AppLink>
          </div>

          <div className="task-list">
            {visiblePeopleItems.map((item) => (
              <PersonAttentionItem
                key={item.title}
                navigate={navigate}
                onResolve={(resolution) => resolveAttentionItem("people", item, resolution)}
                subtitle={item.subtitle}
                title={item.title}
                tone={item.tone}
              />
            ))}
            {visiblePeopleItems.length === 0 ? (
              <p className="attention-empty people-empty">No one needs extra attention right now.</p>
            ) : null}
          </div>
          {resolvedEntries.length > 0 ? (
            <div className="resolved-attention-list">
              {resolvedEntries.map(([id, item]) => (
                <div className="resolved-attention-row" key={id}>
                  <span>
                    <strong>{item.title}</strong> — {item.resolution.label}
                  </span>
                  <button onClick={() => undoResolution(id)} type="button">
                    <LuRotateCcw aria-hidden="true" />
                    Undo
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </section>

        <section className="dashboard-quick-section">
          <div className="panel-head">
            <div>
              <h2>Quick actions</h2>
            </div>
          </div>

          <div className="quick-action-grid">
            <QuickAction href="/app/calendar" icon={LuPlus} label="Add event" navigate={navigate} />
            <QuickAction href="/app/care" icon={LuHeartHandshake} label="Log care item" navigate={navigate} />
            <QuickAction href="/app/serving" icon={LuHandHeart} label="Fill volunteer roles" navigate={navigate} />
            <QuickAction href="/app/people" icon={LuCircleCheck} label="Add a visitor" navigate={navigate} />
          </div>
        </section>
      </main>
    </div>
  );
}

function AttentionItem({
  icon: Icon,
  onResolve,
  subtitle,
  title,
  tone,
}: {
  icon: IconType;
  onResolve: (resolution: AttentionResolution) => void;
  subtitle: string;
  title: string;
  tone: "amber" | "green" | "rose" | "stone";
}) {
  return (
    <article className="attention-item">
      <span className={`attention-icon attention-${tone}`}>
        <Icon aria-hidden="true" />
      </span>
      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      <AttentionMenu onResolve={onResolve} />
    </article>
  );
}

function PersonAttentionItem({
  navigate,
  onResolve,
  subtitle,
  title,
  tone,
}: {
  navigate: (pathname: string) => void;
  onResolve: (resolution: AttentionResolution) => void;
  subtitle: string;
  title: string;
  tone: "amber" | "rose";
}) {
  return (
    <article className="person-attention-item">
      <span className={`attention-dot attention-${tone}`} />
      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      <AppLink className="attention-open-link" href="/app/people" navigate={navigate}>
        Open
      </AppLink>
      <AttentionMenu onResolve={onResolve} />
    </article>
  );
}

function AttentionMenu({ onResolve }: { onResolve: (resolution: AttentionResolution) => void }) {
  const [open, setOpen] = useState<null | "root" | "snooze" | "assign" | "dismiss">(null);
  const [reason, setReason] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const teammates = ["Pastor Reese", "Pastor Mike", "Sarah K.", "Tom R.", "Anna J."];

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(null);
        setReason("");
      }
    };

    document.addEventListener("mousedown", onPointerDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const resolve = (resolution: AttentionResolution) => {
    onResolve(resolution);
    setOpen(null);
    setReason("");
  };

  return (
    <div className="attention-menu" ref={menuRef}>
      <button
        aria-label="Attention item options"
        className="attention-menu-button"
        onClick={() => setOpen((current) => (current ? null : "root"))}
        type="button"
      >
        <LuEllipsis aria-hidden="true" />
      </button>

      {open === "root" ? (
        <div className="attention-menu-popover">
          <button onClick={() => setOpen("snooze")} type="button">
            <LuClock aria-hidden="true" /> Snooze…
          </button>
          <button onClick={() => setOpen("assign")} type="button">
            <LuUserCheck aria-hidden="true" /> Reassign…
          </button>
          <button className="danger" onClick={() => setOpen("dismiss")} type="button">
            <LuX aria-hidden="true" /> Dismiss…
          </button>
        </div>
      ) : null}

      {open === "snooze" ? (
        <div className="attention-menu-popover attention-menu-narrow">
          {["Until tomorrow", "Until next week", "Until Sunday"].map((label) => (
            <button key={label} onClick={() => resolve({ label: `snoozed ${label.toLowerCase()}`, type: "snoozed" })} type="button">
              {label}
            </button>
          ))}
        </div>
      ) : null}

      {open === "assign" ? (
        <div className="attention-menu-popover">
          {teammates.map((person) => (
            <button key={person} onClick={() => resolve({ label: `assigned to ${person}`, type: "assigned" })} type="button">
              <LuUserCheck aria-hidden="true" /> {person}
            </button>
          ))}
        </div>
      ) : null}

      {open === "dismiss" ? (
        <div className="attention-menu-popover attention-dismiss-popover">
          <p>Why are you dismissing this?</p>
          {["Already handled", "Not relevant", "Duplicate"].map((label) => (
            <button key={label} onClick={() => resolve({ label: `dismissed (${label})`, type: "dismissed" })} type="button">
              {label}
            </button>
          ))}
          <div className="attention-dismiss-other">
            <input
              onChange={(event) => setReason(event.target.value)}
              placeholder="Other reason..."
              type="text"
              value={reason}
            />
            <button
              disabled={!reason.trim()}
              onClick={() => resolve({ label: `dismissed (${reason.trim()})`, type: "dismissed" })}
              type="button"
            >
              OK
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function QuickAction({
  href,
  icon: Icon,
  label,
  navigate,
}: {
  href: string;
  icon: IconType;
  label: string;
  navigate: (pathname: string) => void;
}) {
  return (
    <AppLink className="quick-action" href={href} navigate={navigate}>
      <span>
        <Icon aria-hidden="true" />
      </span>
      {label}
    </AppLink>
  );
}

function MetricCard({
  label,
  sub,
  value,
  tone,
}: {
  label: string;
  sub: string;
  value: string;
  tone: "warm" | "rose" | "neutral" | "green";
}) {
  return (
    <article className={`metric-card ${tone}`}>
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{sub}</span>
    </article>
  );
}

function EventCard({
  event,
  navigate,
}: {
  event: DashboardEventItem;
  navigate: (pathname: string) => void;
}) {
  return (
    <article className="event-card dashboard-event-row">
      <div className="event-date-block">
        <span>{event.day}</span>
        <strong>{event.date}</strong>
      </div>
      <div className="dashboard-event-copy">
        <div>
          <h3>{event.title}</h3>
          <p>{event.meta}</p>
        </div>
      </div>
      <AppLink className={`status-pill ${event.tone}`} href={event.href} navigate={navigate}>
        {event.status}
      </AppLink>
    </article>
  );
}
