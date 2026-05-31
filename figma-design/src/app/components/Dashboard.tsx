import { useState, useRef, useEffect } from "react";
import {
  AlertCircle, HeartHandshake, HandHeart, ArrowRight, Plus, CheckCircle2, UserPlus, TrendingUp,
  Clock, UserCheck, X as XIcon, MoreHorizontal, Undo2,
} from "lucide-react";
import { Link } from "react-router";

type AttentionTone = "rose" | "amber";

type Attention = {
  id: string;
  kind: "task" | "person";
  tone: AttentionTone;
  icon: "care" | "alert" | "hand";
  title: string;
  subtitle: string;
};

type Resolution =
  | { type: "snoozed"; until: string }
  | { type: "assigned"; to: string }
  | { type: "dismissed"; reason: string };

const initialAttention: Attention[] = [
  { id: "a1", kind: "task", tone: "rose", icon: "care", title: "Follow up with the Hwang family", subtitle: "Visited Sunday · 3 days ago" },
  { id: "a2", kind: "task", tone: "amber", icon: "alert", title: "Setup Crew needs 2 volunteers", subtitle: "Saturday · 8:00 AM" },
  { id: "a3", kind: "task", tone: "rose", icon: "care", title: "Check on Marlene (recovering)", subtitle: "Owner: Pastor Mike · Due today" },
  { id: "a4", kind: "task", tone: "amber", icon: "hand", title: "Confirm Greeters team for Sunday", subtitle: "1 unconfirmed" },
];

const initialPeople: Attention[] = [
  { id: "p1", kind: "person", tone: "rose", icon: "care", title: "The Daniels Family", subtitle: "Visitor not yet contacted · Visited Apr 27" },
  { id: "p2", kind: "person", tone: "amber", icon: "alert", title: "Daniel P.", subtitle: "Declined serving twice in a row · Greeter — May 4 & May 11" },
  { id: "p3", kind: "person", tone: "amber", icon: "alert", title: "The Patel Family", subtitle: "Absent 3 Sundays · Last seen Apr 6" },
  { id: "p4", kind: "person", tone: "rose", icon: "care", title: "Marlene Okafor", subtitle: "Prayer request overdue follow-up · 2 days past due" },
];

const teammates = ["Pastor Reese", "Pastor Mike", "Sarah K.", "Tom R.", "Anna J."];

export function Dashboard() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const [tasks, setTasks] = useState(initialAttention);
  const [people, setPeople] = useState(initialPeople);
  const [resolved, setResolved] = useState<Record<string, { item: Attention; resolution: Resolution; from: "tasks" | "people" }>>({});

  function resolve(from: "tasks" | "people", id: string, resolution: Resolution) {
    const list = from === "tasks" ? tasks : people;
    const item = list.find((x) => x.id === id);
    if (!item) return;
    if (from === "tasks") setTasks((xs) => xs.filter((x) => x.id !== id));
    else setPeople((xs) => xs.filter((x) => x.id !== id));
    setResolved((r) => ({ ...r, [id]: { item, resolution, from } }));
  }

  function undo(id: string) {
    const entry = resolved[id];
    if (!entry) return;
    if (entry.from === "tasks") setTasks((xs) => [entry.item, ...xs]);
    else setPeople((xs) => [entry.item, ...xs]);
    setResolved((r) => {
      const { [id]: _, ...rest } = r;
      return rest;
    });
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm text-[#9CA3AF]">{today}</p>
        <h1 className="mt-1">Good morning, Pastor Reese</h1>
        <p className="mt-2 text-[#4B5563] max-w-2xl">
          Here's what's happening this week — and who could use a little extra care.
        </p>
      </header>

      <section>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-[#4B5563]" />
          <h2>Ministry health</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <HealthCard label="Upcoming events" value="6" sub="this week" tone="stone" />
          <HealthCard label="Volunteer coverage" value="82%" sub="3 gaps to fill" tone="amber" />
          <HealthCard label="Care follow-ups" value="5" sub="2 overdue" tone="rose" />
          <HealthCard label="New families" value="2" sub="last 30 days" tone="emerald" />
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card title="This week" linkLabel="Calendar" linkTo="/calendar" className="lg:col-span-2">
          <ul className="divide-y divide-[#EEF1F4]">
            {[
              { day: "Wed", date: "30", title: "Midweek Prayer", time: "6:30 PM", owner: "Pastor Mike", status: "Staffed" },
              { day: "Thu", date: "01", title: "Youth Night", time: "7:00 PM", owner: "Sarah K.", status: "1 gap" },
              { day: "Sat", date: "03", title: "Setup Crew", time: "8:00 AM", owner: "Tom R.", status: "2 gaps" },
              { day: "Sun", date: "04", title: "Sunday Service — 9 AM", time: "9:00 AM", owner: "Pastor Reese", status: "Staffed" },
              { day: "Sun", date: "04", title: "Sunday Service — 11 AM", time: "11:00 AM", owner: "Pastor Reese", status: "Staffed" },
            ].map((e, i) => (
              <li key={i} className="flex items-center gap-4 py-3">
                <div className="w-12 text-center shrink-0">
                  <div className="text-xs text-[#9CA3AF] uppercase">{e.day}</div>
                  <div className="text-[#2F2F2F]">{e.date}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="truncate">{e.title}</div>
                  <div className="text-sm text-[#9CA3AF] truncate">{e.time} · {e.owner}</div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                  e.status === "Staffed" ? "bg-[#EAF7F0] text-[#3FA76B]" : "bg-[#FFF4E5] text-[#C77A2C]"
                }`}>
                  {e.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Needs your attention" linkLabel="Care" linkTo="/care">
          <ul className="space-y-1">
            {tasks.map((t) => (
              <AttentionRow key={t.id} item={t} onResolve={(r) => resolve("tasks", t.id, r)} />
            ))}
            {tasks.length === 0 && (
              <li className="text-sm text-[#9CA3AF] px-3 py-6 text-center">All clear — you're caught up.</li>
            )}
          </ul>
        </Card>
      </div>

      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-[#4B5563]" />
            <h2>People requiring attention</h2>
          </div>
          <Link to="/people" className="text-sm text-[#4B5563] hover:text-[#2F2F2F] inline-flex items-center gap-1">
            People <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <ul className="bg-white rounded-2xl border border-[#E5E7EB] divide-y divide-[#EEF1F4]">
          {people.map((p) => (
            <PersonAlertRow key={p.id} item={p} onResolve={(r) => resolve("people", p.id, r)} />
          ))}
          {people.length === 0 && (
            <li className="text-sm text-[#9CA3AF] px-5 py-8 text-center">No one needs extra attention right now.</li>
          )}
        </ul>

        {Object.keys(resolved).length > 0 && (
          <div className="mt-3 space-y-1.5">
            {Object.entries(resolved).map(([id, { item, resolution }]) => (
              <div
                key={id}
                className="flex items-center justify-between gap-2 text-xs text-[#4B5563] bg-[#F7F9FB] border border-[#E5E7EB] rounded-lg px-3 py-1.5"
              >
                <span className="truncate">
                  <span className="text-[#2F2F2F]">{item.title}</span> — {resolutionLabel(resolution)}
                </span>
                <button
                  onClick={() => undo(id)}
                  className="inline-flex items-center gap-1 text-[#4A90E2] hover:underline shrink-0"
                >
                  <Undo2 className="w-3 h-3" /> Undo
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>Quick actions</h2>
        <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <QuickAction to="/calendar" icon={<Plus className="w-4 h-4" />} label="Add event" />
          <QuickAction to="/care" icon={<HeartHandshake className="w-4 h-4" />} label="Log care item" />
          <QuickAction to="/serving" icon={<HandHeart className="w-4 h-4" />} label="Fill volunteer roles" />
          <QuickAction to="/people" icon={<CheckCircle2 className="w-4 h-4" />} label="Add a visitor" />
        </div>
      </section>
    </div>
  );
}

function resolutionLabel(r: Resolution) {
  if (r.type === "snoozed") return `snoozed until ${r.until}`;
  if (r.type === "assigned") return `assigned to ${r.to}`;
  return `dismissed (${r.reason})`;
}

function HealthCard({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: "stone" | "amber" | "rose" | "emerald" }) {
  const tones: Record<string, string> = {
    stone: "bg-white border-[#E5E7EB]",
    amber: "bg-[#FFF4E5] border-[#FCE3C2]",
    rose: "bg-[#FDECEC] border-[#F8CECE]",
    emerald: "bg-[#EAF7F0] border-[#C6E9D3]",
  };
  return (
    <div className={`rounded-xl border px-4 py-3.5 ${tones[tone]}`}>
      <div className="text-sm text-[#4B5563]">{label}</div>
      <div className="mt-1 text-2xl text-[#2F2F2F]">{value}</div>
      <div className="text-xs text-[#9CA3AF] mt-0.5">{sub}</div>
    </div>
  );
}

function Card({ title, linkLabel, linkTo, className, children }: { title: string; linkLabel?: string; linkTo?: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={`bg-white rounded-2xl border border-[#E5E7EB] p-5 ${className ?? ""}`}>
      <div className="flex items-center justify-between mb-4">
        <h2>{title}</h2>
        {linkLabel && linkTo && (
          <Link to={linkTo} className="text-sm text-[#4B5563] hover:text-[#2F2F2F] inline-flex items-center gap-1">
            {linkLabel} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function iconFor(kind: Attention["icon"], tone: AttentionTone) {
  const color = tone === "rose" ? "text-[#EB5757]" : "text-[#F2A65A]";
  if (kind === "care") return <HeartHandshake className={`w-4 h-4 ${color}`} />;
  if (kind === "alert") return <AlertCircle className={`w-4 h-4 ${color}`} />;
  return <HandHeart className={`w-4 h-4 ${color}`} />;
}

function AttentionRow({ item, onResolve }: { item: Attention; onResolve: (r: Resolution) => void }) {
  return (
    <li className="group flex gap-3 p-3 rounded-lg hover:bg-[#F7F9FB] transition-colors">
      <div className="mt-0.5 w-7 h-7 rounded-full bg-[#EEF1F4] flex items-center justify-center shrink-0">
        {iconFor(item.icon, item.tone)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm">{item.title}</div>
        <div className="text-xs text-[#9CA3AF] mt-0.5">{item.subtitle}</div>
      </div>
      <AttentionMenu onResolve={onResolve} />
    </li>
  );
}

function PersonAlertRow({ item, onResolve }: { item: Attention; onResolve: (r: Resolution) => void }) {
  const dot = item.tone === "rose" ? "bg-[#EB5757]" : "bg-[#F2A65A]";
  return (
    <li className="flex items-center gap-3 px-5 py-3.5 hover:bg-[#F7F9FB]">
      <span className={`w-2.5 h-2.5 rounded-full ${dot} shrink-0`} />
      <div className="flex-1 min-w-0">
        <div className="text-sm text-[#2F2F2F]">{item.title}</div>
        <div className="text-xs text-[#9CA3AF] mt-0.5">{item.subtitle}</div>
      </div>
      <button className="text-sm text-[#4A90E2] hover:underline whitespace-nowrap">Open</button>
      <AttentionMenu onResolve={onResolve} />
    </li>
  );
}

function AttentionMenu({ onResolve }: { onResolve: (r: Resolution) => void }) {
  const [open, setOpen] = useState<null | "root" | "snooze" | "assign" | "dismiss">(null);
  const [reason, setReason] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(null);
        setReason("");
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function snooze(label: string) {
    onResolve({ type: "snoozed", until: label });
    setOpen(null);
  }
  function assign(to: string) {
    onResolve({ type: "assigned", to });
    setOpen(null);
  }
  function dismiss(r: string) {
    if (!r.trim()) return;
    onResolve({ type: "dismissed", reason: r.trim() });
    setOpen(null);
    setReason("");
  }

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        onClick={() => setOpen((o) => (o ? null : "root"))}
        aria-label="Attention item options"
        className="p-1.5 rounded-md text-[#9CA3AF] hover:text-[#2F2F2F] hover:bg-[#EEF1F4]"
      >
        <MoreHorizontal className="w-4 h-4" />
      </button>

      {open === "root" && (
        <div className="absolute right-0 z-20 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-xl shadow-lg p-1">
          <MenuButton icon={<Clock className="w-3.5 h-3.5" />} label="Snooze…" onClick={() => setOpen("snooze")} />
          <MenuButton icon={<UserCheck className="w-3.5 h-3.5" />} label="Reassign…" onClick={() => setOpen("assign")} />
          <MenuButton icon={<XIcon className="w-3.5 h-3.5" />} label="Dismiss…" tone="danger" onClick={() => setOpen("dismiss")} />
        </div>
      )}

      {open === "snooze" && (
        <div className="absolute right-0 z-20 mt-1 w-44 bg-white border border-[#E5E7EB] rounded-xl shadow-lg p-1">
          <MenuButton label="Until tomorrow" onClick={() => snooze("tomorrow")} />
          <MenuButton label="Until next week" onClick={() => snooze("next week")} />
          <MenuButton label="Until Sunday" onClick={() => snooze("Sunday")} />
        </div>
      )}

      {open === "assign" && (
        <div className="absolute right-0 z-20 mt-1 w-52 bg-white border border-[#E5E7EB] rounded-xl shadow-lg p-1">
          {teammates.map((t) => (
            <MenuButton key={t} icon={<UserCheck className="w-3.5 h-3.5" />} label={t} onClick={() => assign(t)} />
          ))}
        </div>
      )}

      {open === "dismiss" && (
        <div className="absolute right-0 z-20 mt-1 w-64 bg-white border border-[#E5E7EB] rounded-xl shadow-lg p-2 space-y-2">
          <div className="text-xs text-[#4B5563] px-1">Why are you dismissing this?</div>
          <div className="space-y-1">
            {["Already handled", "Not relevant", "Duplicate"].map((r) => (
              <MenuButton key={r} label={r} onClick={() => dismiss(r)} />
            ))}
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Other reason…"
              className="flex-1 text-sm px-2 py-1 rounded-md bg-[#F7F9FB] border border-[#E5E7EB] outline-none focus:bg-white focus:border-[#4A90E2]"
            />
            <button
              onClick={() => dismiss(reason)}
              disabled={!reason.trim()}
              className="text-sm px-2 py-1 rounded-md bg-[#4A90E2] text-white hover:bg-[#3A7BC8]"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuButton({ icon, label, onClick, tone }: { icon?: React.ReactNode; label: string; onClick: () => void; tone?: "danger" }) {
  const color = tone === "danger" ? "text-[#C84747] hover:bg-[#FDECEC]" : "text-[#2F2F2F] hover:bg-[#F7F9FB]";
  return (
    <button
      onClick={onClick}
      className={`w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded-md text-sm ${color}`}
    >
      {icon && <span className="text-[#9CA3AF]">{icon}</span>}
      {label}
    </button>
  );
}

function QuickAction({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link to={to} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] hover:bg-[#F7F9FB] transition-colors">
      <span className="w-8 h-8 rounded-lg bg-[#EEF1F4] flex items-center justify-center text-[#4B5563]">{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
