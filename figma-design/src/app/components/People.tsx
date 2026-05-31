import { useState } from "react";
import { Search, Plus, HeartHandshake, UsersRound, HandHeart, MessageCircle, Activity as ActivityIcon, Home, Phone, Mail } from "lucide-react";
import { Visibility, type VisibilityLevel } from "./Visibility";

type CareItem = { date: string; text: string; status: "open" | "done"; level: VisibilityLevel };
type Person = {
  id: string;
  name: string;
  family: string;
  role: string;
  groups: string[];
  serving: string[];
  phone?: string;
  email?: string;
  notes: { date: string; text: string; level: VisibilityLevel }[];
  care: CareItem[];
  activity: [string, string][];
};

const people: Person[] = [
  {
    id: "1", name: "Anna Jacobs", family: "Jacobs Family", role: "Greeter Lead",
    groups: ["Hospitality Team", "Tuesday Night — Westside"],
    serving: ["Sunday Greeter", "New Member Coach"],
    phone: "(555) 010-1102", email: "anna@example.com",
    notes: [{ date: "Apr 21", text: "Stepping back from worship for a season.", level: "leadership" }],
    care: [
      { date: "May 15", text: "Mid-May check-in scheduled", status: "open", level: "pastoral" },
      { date: "Apr 10", text: "Coffee with Pastor Reese", status: "done", level: "pastoral" },
    ],
    activity: [["Confirmed Greeter — Sunday 11 AM", "yesterday"], ["Joined Tuesday Night small group", "Apr 14"]],
  },
  {
    id: "2", name: "The Daniels Family", family: "Daniels Family", role: "New visitors",
    groups: [], serving: [],
    notes: [{ date: "Apr 27", text: "Visited Sunday — three kids, oldest interested in youth.", level: "team" }],
    care: [
      { date: "Today", text: "Welcome call this week", status: "open", level: "pastoral" },
      { date: "May 4", text: "Invite to dinner with the Smiths", status: "open", level: "team" },
    ],
    activity: [["Added as new visitors", "Apr 27"], ["Welcome packet sent", "Apr 28"]],
  },
  {
    id: "3", name: "Marlene Okafor", family: "Okafor Family", role: "Member · Prayer Team",
    groups: ["Prayer Team"], serving: ["Wednesday Prayer"],
    phone: "(555) 010-2231",
    notes: [{ date: "Apr 24", text: "Recovering from surgery — meals being coordinated.", level: "pastoral" }],
    care: [
      { date: "Today", text: "Pastor Mike calling today", status: "open", level: "pastoral" },
      { date: "Apr 28", text: "Tuesday meal arranged", status: "done", level: "team" },
    ],
    activity: [["Marked unavailable for Wednesday Prayer", "Apr 24"]],
  },
  {
    id: "4", name: "Tom Rivera", family: "Rivera Family", role: "Setup Crew Lead",
    groups: ["Setup Crew"], serving: ["Saturday Setup"],
    email: "tom@example.com",
    notes: [],
    care: [],
    activity: [["Confirmed Setup — Saturday", "Mon"]],
  },
  {
    id: "5", name: "The Hwang Family", family: "Hwang Family", role: "Members",
    groups: ["Young Adults", "Hospitality"], serving: ["Snacks — Youth Night"],
    notes: [{ date: "Apr 26", text: "Son starting youth this week — first time.", level: "team" }],
    care: [{ date: "May 2", text: "Follow up after youth night", status: "open", level: "pastoral" }],
    activity: [["RSVPed snacks for Youth Night", "Apr 26"]],
  },
];

export function People() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Person>(people[1]);

  const filtered = people.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-[#4B5563]">A shepherding timeline for each person — not a contact record.</p>
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]">
          <Plus className="w-4 h-4" /> Add person
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.6fr] gap-6">
        <div className="bg-white rounded-2xl border border-[#E5E7EB]">
          <div className="p-3 border-b border-[#EEF1F4]">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search people"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F7F9FB] border border-[#E5E7EB] outline-none focus:bg-white focus:border-[#D1D5DB]"
              />
            </div>
          </div>
          <ul className="divide-y divide-[#EEF1F4] max-h-[620px] overflow-y-auto">
            {filtered.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => setSelected(p)}
                  className={`w-full text-left flex items-center gap-3 px-4 py-3 transition-colors ${
                    selected.id === p.id ? "bg-[#F7F9FB]" : "hover:bg-[#F7F9FB]"
                  }`}
                >
                  <Avatar name={p.name} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate">{p.name}</div>
                    <div className="text-sm text-[#9CA3AF] truncate">{p.role}</div>
                  </div>
                  {p.care.some((c) => c.status === "open") && (
                    <span className="w-2 h-2 rounded-full bg-[#EB5757]" title="Open care" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-6">
          <div className="flex items-start gap-4">
            <Avatar name={selected.name} large />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <h2>{selected.name}</h2>
                  <p className="text-sm text-[#9CA3AF]">{selected.role}</p>
                </div>
                {selected.care.some((c) => c.status === "open") && (
                  <Visibility level="pastoral" />
                )}
              </div>
            </div>
          </div>

          <Section title="Family" icon={<Home className="w-4 h-4" />}>
            <p className="text-sm">{selected.family}</p>
          </Section>

          <Section title="Groups" icon={<UsersRound className="w-4 h-4" />}>
            {selected.groups.length === 0 ? (
              <p className="text-sm text-[#9CA3AF]">Not in any group yet.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {selected.groups.map((g) => (
                  <span key={g} className="text-xs px-2 py-1 rounded-full bg-[#EEF1F4] text-[#4B5563]">{g}</span>
                ))}
              </div>
            )}
          </Section>

          <Section title="Serving" icon={<HandHeart className="w-4 h-4" />}>
            {selected.serving.length === 0 ? (
              <p className="text-sm text-[#9CA3AF]">No serving roles assigned.</p>
            ) : (
              <ul className="space-y-1.5">
                {selected.serving.map((s) => (
                  <li key={s} className="text-sm flex items-center justify-between bg-[#F7F9FB] rounded-md px-3 py-2">
                    <span>{s}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#EAF7F0] text-[#3FA76B]">Active</span>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Care timeline" icon={<HeartHandshake className="w-4 h-4" />}>
            {selected.care.length === 0 ? (
              <p className="text-sm text-[#9CA3AF]">No care actions yet.</p>
            ) : (
              <ol className="relative border-l-2 border-[#EEF1F4] pl-4 space-y-3">
                {selected.care.map((c, i) => (
                  <li key={i} className="relative">
                    <span className={`absolute -left-[22px] top-1.5 w-3 h-3 rounded-full border-2 border-white ${
                      c.status === "done" ? "bg-[#6FCF97]" : "bg-[#EB5757]"
                    }`} />
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className={`text-sm ${c.status === "done" ? "line-through text-[#9CA3AF]" : ""}`}>{c.text}</div>
                      <Visibility level={c.level} showLabel={false} />
                    </div>
                    <div className="text-xs text-[#9CA3AF] mt-0.5">{c.date}</div>
                  </li>
                ))}
              </ol>
            )}
          </Section>

          <Section title="Recent activity" icon={<ActivityIcon className="w-4 h-4" />}>
            <ul className="space-y-2 text-sm">
              {selected.activity.map(([what, when], i) => (
                <li key={i} className="flex items-baseline gap-2 text-[#4B5563]">
                  <span className="flex-1 truncate">{what}</span>
                  <span className="text-xs text-[#9CA3AF] whitespace-nowrap">{when}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Notes" icon={<MessageCircle className="w-4 h-4" />}>
            {selected.notes.length === 0 ? (
              <p className="text-sm text-[#9CA3AF]">No notes yet.</p>
            ) : (
              <ul className="space-y-2">
                {selected.notes.map((n, i) => (
                  <li key={i} className="bg-[#F7F9FB] rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#9CA3AF]">{n.date}</span>
                      <Visibility level={n.level} />
                    </div>
                    <div className="text-sm">{n.text}</div>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          {(selected.phone || selected.email) && (
            <div className="pt-4 border-t border-[#EEF1F4] flex flex-wrap gap-4 text-sm text-[#9CA3AF]">
              {selected.phone && <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{selected.phone}</span>}
              {selected.email && <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />{selected.email}</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Avatar({ name, large }: { name: string; large?: boolean }) {
  const initials = name.replace(/^The\s+/, "").split(" ").map((s) => s[0]).slice(0, 2).join("");
  return (
    <div className={`rounded-full bg-[#D7F0E2] text-[#3FA76B] flex items-center justify-center shrink-0 ${
      large ? "w-14 h-14" : "w-9 h-9 text-sm"
    }`}>
      {initials}
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[#4B5563] mb-2">
        {icon}
        <h3>{title}</h3>
      </div>
      {children}
    </div>
  );
}
