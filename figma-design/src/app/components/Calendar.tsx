import { useState } from "react";
import { Plus, MapPin, User, Users, ChevronLeft, ChevronRight } from "lucide-react";

type Event = {
  id: string;
  day: number; // day of month
  title: string;
  time: string;
  owner: string;
  location: string;
  roles: { name: string; assigned?: string }[];
  notes?: string;
  care?: string[];
};

const events: Event[] = [
  { id: "1", day: 30, title: "Midweek Prayer", time: "6:30 PM", owner: "Pastor Mike", location: "Chapel",
    roles: [{ name: "Worship Lead", assigned: "Anna J." }, { name: "Tech", assigned: "Tom R." }] },
  { id: "2", day: 1, title: "Youth Night", time: "7:00 PM", owner: "Sarah K.", location: "Youth Hall",
    roles: [{ name: "Lead", assigned: "Sarah K." }, { name: "Snack Team" }],
    notes: "New series kickoff — extra greeters appreciated.",
    care: ["Welcome the Daniels' son for the first time"] },
  { id: "3", day: 3, title: "Setup Crew", time: "8:00 AM", owner: "Tom R.", location: "Main Hall",
    roles: [{ name: "Lead", assigned: "Tom R." }, { name: "Helper" }, { name: "Helper" }] },
  { id: "4", day: 4, title: "Sunday Service — 9 AM", time: "9:00 AM", owner: "Pastor Reese", location: "Sanctuary",
    roles: [{ name: "Greeters", assigned: "3 assigned" }, { name: "Worship", assigned: "Full team" }] },
  { id: "5", day: 4, title: "Sunday Service — 11 AM", time: "11:00 AM", owner: "Pastor Reese", location: "Sanctuary",
    roles: [{ name: "Greeters", assigned: "3 assigned" }, { name: "Worship", assigned: "Full team" }] },
];

export function Calendar() {
  const [view, setView] = useState<"week" | "month">("week");
  const [selected, setSelected] = useState<Event | null>(events[1]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1>Calendar</h1>
          <p className="mt-1 text-[#4B5563]">Plan the week, assign owners, fill the gaps.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex bg-white border border-[#E5E7EB] rounded-lg p-0.5">
            {(["week", "month"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors capitalize ${
                  view === v ? "bg-[#4A90E2] text-white" : "text-[#4B5563] hover:text-[#2F2F2F]"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]">
            <Plus className="w-4 h-4" /> New event
          </button>
        </div>
      </header>

      <div className="flex items-center justify-between">
        <button className="p-1.5 rounded-md hover:bg-[#EEF1F4]"><ChevronLeft className="w-4 h-4" /></button>
        <span>{view === "week" ? "Apr 28 – May 4, 2026" : "May 2026"}</span>
        <button className="p-1.5 rounded-md hover:bg-[#EEF1F4]"><ChevronRight className="w-4 h-4" /></button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {view === "week" ? (
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              ["Tue", 28], ["Wed", 29], ["Wed", 30], ["Thu", 1], ["Fri", 2], ["Sat", 3], ["Sun", 4],
            ].map(([d, n], i) => {
              const dayEvents = events.filter((e) => e.day === n);
              return (
                <div key={i} className="bg-white rounded-xl border border-[#E5E7EB] p-3 min-h-[120px]">
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-xs uppercase text-[#9CA3AF]">{d}</span>
                    <span>{n}</span>
                  </div>
                  <div className="space-y-1.5">
                    {dayEvents.length === 0 ? (
                      <p className="text-xs text-[#9CA3AF]">No events</p>
                    ) : (
                      dayEvents.map((e) => (
                        <button
                          key={e.id}
                          onClick={() => setSelected(e)}
                          className={`w-full text-left text-xs px-2 py-1.5 rounded-md transition-colors ${
                            selected?.id === e.id ? "bg-[#4A90E2] text-white" : "bg-[#EEF1F4] hover:bg-[#E5E7EB] text-[#2F2F2F]"
                          }`}
                        >
                          <div className="truncate">{e.title}</div>
                          <div className={`truncate ${selected?.id === e.id ? "text-[#D1D5DB]" : "text-[#9CA3AF]"}`}>
                            {e.time}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="lg:col-span-2 bg-white rounded-xl border border-[#E5E7EB] p-4">
            <div className="grid grid-cols-7 gap-1 text-xs text-[#9CA3AF] mb-2">
              {["S","M","T","W","T","F","S"].map((d, i) => <div key={i} className="text-center">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - 4;
                const has = events.some((e) => e.day === day);
                return (
                  <div key={i} className={`aspect-square p-1.5 rounded-md text-sm ${
                    day < 1 || day > 31 ? "text-[#D1D5DB]" : "text-[#2F2F2F] hover:bg-[#F7F9FB] cursor-pointer"
                  }`}>
                    <div>{day > 0 && day <= 31 ? day : ""}</div>
                    {has && <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#4A90E2]" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Event detail */}
        <aside className="bg-white rounded-xl border border-[#E5E7EB] p-5">
          {selected ? (
            <>
              <h2>{selected.title}</h2>
              <p className="mt-1 text-sm text-[#9CA3AF]">May {selected.day} · {selected.time}</p>
              <div className="mt-4 space-y-2 text-sm">
                <Row icon={<User className="w-4 h-4" />} label="Owner" value={selected.owner} />
                <Row icon={<MapPin className="w-4 h-4" />} label="Location" value={selected.location} />
              </div>

              <div className="mt-5">
                <div className="flex items-center gap-1.5 mb-2 text-sm text-[#4B5563]">
                  <Users className="w-4 h-4" /> Roles
                </div>
                <ul className="space-y-1.5">
                  {selected.roles.map((r, i) => (
                    <li key={i} className="flex items-center justify-between text-sm py-1.5 px-2 rounded-md bg-[#F7F9FB]">
                      <span>{r.name}</span>
                      <span className={r.assigned ? "text-[#4B5563]" : "text-[#C77A2C]"}>
                        {r.assigned ?? "Unfilled"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.notes && (
                <div className="mt-5">
                  <div className="text-sm text-[#4B5563] mb-1">Notes</div>
                  <p className="text-sm text-[#2F2F2F] bg-[#F7F9FB] rounded-md p-3">{selected.notes}</p>
                </div>
              )}

              {selected.care && (
                <div className="mt-5">
                  <div className="text-sm text-[#4B5563] mb-1.5">Linked care</div>
                  <ul className="space-y-1.5">
                    {selected.care.map((c, i) => (
                      <li key={i} className="text-sm bg-[#FDECEC] text-[#C84747] rounded-md px-3 py-2">{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-[#9CA3AF]">Pick an event to see details.</p>
          )}
        </aside>
      </div>
    </div>
  );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-[#4B5563]">
      <span className="text-[#9CA3AF]">{icon}</span>
      <span className="text-[#9CA3AF]">{label}:</span>
      <span>{value}</span>
    </div>
  );
}
