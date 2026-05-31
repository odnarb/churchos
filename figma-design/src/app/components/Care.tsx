import { useState } from "react";
import { Plus, Check, MessageCircle, X, HeartHandshake } from "lucide-react";
import { Visibility, VisibilitySelector, type VisibilityLevel } from "./Visibility";
import { EmptyState } from "./States";

type CareItem = {
  id: string;
  title: string;
  person: string;
  owner: string;
  due: string;
  status: "open" | "in-progress" | "done";
  visibility: VisibilityLevel;
  context?: string;
  comments: { who: string; text: string; when: string }[];
};

const initial: CareItem[] = [
  {
    id: "1", title: "Welcome call to the Daniels Family", person: "Daniels Family",
    owner: "Pastor Reese", due: "Today", status: "open", visibility: "pastoral",
    context: "First-time visitors on Apr 27.",
    comments: [{ who: "Sarah K.", text: "I'll bring cookies on Sunday too.", when: "yesterday" }],
  },
  {
    id: "2", title: "Check on Marlene (recovering)", person: "Marlene Okafor",
    owner: "Pastor Mike", due: "Today", status: "in-progress", visibility: "pastoral",
    context: "Surgery recovery — meals coordinated.",
    comments: [],
  },
  {
    id: "3", title: "Follow up after youth night", person: "Hwang Family",
    owner: "Sarah K.", due: "Fri May 2", status: "open", visibility: "team",
    context: "Son's first youth night.",
    comments: [],
  },
  {
    id: "4", title: "Mid-May check-in", person: "Anna Jacobs",
    owner: "Pastor Reese", due: "May 15", status: "open", visibility: "leadership",
    context: "Stepping back from worship.",
    comments: [],
  },
  {
    id: "5", title: "Tuesday meal arranged", person: "Marlene Okafor",
    owner: "Tom R.", due: "Apr 28", status: "done", visibility: "team",
    comments: [{ who: "Tom R.", text: "Dropped off at 6 PM.", when: "yesterday" }],
  },
];

export function Care() {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | "mine" | "open">("open");
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState<{ title: string; person: string; visibility: VisibilityLevel }>({
    title: "",
    person: "",
    visibility: "pastoral",
  });

  function complete(id: string) {
    setItems((xs) => xs.map((x) => (x.id === id ? { ...x, status: "done" } : x)));
  }

  function submitDraft(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.title.trim()) return;
    setItems((xs) => [
      {
        id: String(Date.now()),
        title: draft.title.trim(),
        person: draft.person.trim() || "—",
        owner: "Pastor Reese",
        due: "Today",
        status: "open",
        visibility: draft.visibility,
        comments: [],
      },
      ...xs,
    ]);
    setDraft({ title: "", person: "", visibility: "pastoral" });
    setComposing(false);
  }

  const visible = items.filter((i) =>
    filter === "all" ? true : filter === "mine" ? i.owner === "Pastor Reese" : i.status !== "done",
  );

  const open = items.filter((i) => i.status !== "done").length;
  const done = items.filter((i) => i.status === "done").length;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>Care & Follow-up</h1>
          <p className="mt-1 text-[#4B5563]">Make sure no one falls through the cracks.</p>
        </div>
        <button
          onClick={() => setComposing((c) => !c)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]"
        >
          <Plus className="w-4 h-4" /> New care item
        </button>
      </header>

      {composing && (
        <form
          onSubmit={submitDraft}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3>New care item</h3>
            <button
              type="button"
              onClick={() => setComposing(false)}
              className="text-[#9CA3AF] hover:text-[#2F2F2F]"
              aria-label="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm text-[#4B5563]">What needs to happen?</span>
              <input
                autoFocus
                value={draft.title}
                onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                placeholder="e.g. Welcome call to the Park family"
                className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F7F9FB] border border-[#E5E7EB] outline-none focus:bg-white focus:border-[#4A90E2]"
              />
            </label>
            <label className="block">
              <span className="text-sm text-[#4B5563]">Who is this for?</span>
              <input
                value={draft.person}
                onChange={(e) => setDraft((d) => ({ ...d, person: e.target.value }))}
                placeholder="Person or family"
                className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F7F9FB] border border-[#E5E7EB] outline-none focus:bg-white focus:border-[#4A90E2]"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#4B5563]">Visibility</span>
              <VisibilitySelector
                value={draft.visibility}
                onChange={(v) => setDraft((d) => ({ ...d, visibility: v }))}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setComposing(false)}
                className="px-3 py-1.5 rounded-lg text-sm text-[#4B5563] hover:bg-[#F7F9FB]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]"
              >
                Add care item
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat label="Open" value={open} tone="rose" />
        <Stat label="Due today" value={items.filter((i) => i.due === "Today" && i.status !== "done").length} tone="amber" />
        <Stat label="Mine" value={items.filter((i) => i.owner === "Pastor Reese" && i.status !== "done").length} tone="stone" />
        <Stat label="Completed" value={done} tone="emerald" />
      </div>

      <div className="inline-flex bg-white border border-[#E5E7EB] rounded-lg p-0.5">
        {(["open", "mine", "all"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-sm rounded-md capitalize transition-colors ${
              filter === f ? "bg-[#4A90E2] text-white" : "text-[#4B5563] hover:text-[#2F2F2F]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 && (
        <EmptyState
          icon={HeartHandshake}
          title={filter === "open" ? "No open care items" : filter === "mine" ? "Nothing assigned to you" : "No care items yet"}
          message={
            filter === "open"
              ? "Everyone's been followed up with. Nice work."
              : filter === "mine"
                ? "You're caught up. Switch filters to see the rest of the team's work."
                : "Add the first care item to start tracking follow-ups."
          }
          action={
            <button
              onClick={() => setComposing(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]"
            >
              <Plus className="w-4 h-4" /> New care item
            </button>
          }
        />
      )}

      <ul className="space-y-3">
        {visible.map((i) => (
          <li key={i.id} className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className={i.status === "done" ? "line-through text-[#9CA3AF]" : ""}>{i.title}</h3>
                  <StatusBadge status={i.status} />
                  <Visibility level={i.visibility} />
                </div>
                <p className="mt-1 text-sm text-[#4B5563]">
                  For <span className="text-[#2F2F2F]">{i.person}</span> · Owner <span className="text-[#2F2F2F]">{i.owner}</span> · Due {i.due}
                </p>
                {i.context && <p className="mt-2 text-sm text-[#4B5563]">{i.context}</p>}
              </div>
              {i.status !== "done" && (
                <button
                  onClick={() => complete(i.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-sm hover:bg-emerald-700"
                >
                  <Check className="w-3.5 h-3.5" /> Mark complete
                </button>
              )}
            </div>

            {i.comments.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[#EEF1F4] space-y-2">
                {i.comments.map((c, idx) => (
                  <div key={idx} className="flex gap-2 text-sm">
                    <MessageCircle className="w-3.5 h-3.5 mt-1 text-[#9CA3AF] shrink-0" />
                    <div>
                      <span className="text-[#2F2F2F]">{c.who}</span>
                      <span className="text-[#9CA3AF]"> · {c.when}</span>
                      <p className="text-[#4B5563]">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: "stone" | "amber" | "rose" | "emerald" }) {
  const tones: Record<string, string> = {
    stone: "bg-white border-[#E5E7EB]",
    amber: "bg-[#FFF4E5] border-[#FCE3C2]",
    rose: "bg-[#FDECEC] border-[#F8CECE]",
    emerald: "bg-[#EAF7F0] border-emerald-100",
  };
  return (
    <div className={`rounded-xl border px-4 py-3.5 ${tones[tone]}`}>
      <div className="text-sm text-[#4B5563]">{label}</div>
      <div className="mt-1 text-2xl">{value}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: CareItem["status"] }) {
  const map = {
    open: "bg-[#FDECEC] text-[#C84747]",
    "in-progress": "bg-[#FFF4E5] text-[#C77A2C]",
    done: "bg-[#EAF7F0] text-[#3FA76B]",
  } as const;
  const label = { open: "Open", "in-progress": "In progress", done: "Complete" } as const;
  return <span className={`text-xs px-2 py-0.5 rounded-full ${map[status]}`}>{label[status]}</span>;
}
