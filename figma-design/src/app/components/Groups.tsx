import { Link } from "react-router";
import { Plus, CalendarDays, Users } from "lucide-react";

type Group = {
  id: string;
  name: string;
  type: "Small Group" | "Team" | "Class";
  leader: string;
  members: number;
  schedule: string;
  nextEvent?: string;
  linkable?: boolean;
};

const groups: Group[] = [
  { id: "westside", name: "Tuesday Night — Westside", type: "Small Group", leader: "Daniel & Maya P.", members: 12, schedule: "Tuesdays · 7 PM", nextEvent: "May 6 — Study night" },
  { id: "setup", name: "Setup Crew", type: "Team", leader: "Tom Rivera", members: 8, schedule: "Saturdays · 8 AM", nextEvent: "May 3 — Setup", linkable: true },
  { id: "hospitality", name: "Hospitality Team", type: "Team", leader: "Anna Jacobs", members: 14, schedule: "Sundays", nextEvent: "May 4 — Both services", linkable: true },
  { id: "young-adults", name: "Young Adults", type: "Small Group", leader: "Sarah K.", members: 18, schedule: "Thursdays · 7 PM", nextEvent: "May 1 — Youth Night collab" },
  { id: "prayer", name: "Prayer Team", type: "Team", leader: "Marlene Okafor", members: 9, schedule: "Wednesdays · 6:30 PM", nextEvent: "Apr 30 — Midweek Prayer", linkable: true },
  { id: "worship", name: "Worship Team", type: "Team", leader: "Marcus L.", members: 11, schedule: "Sundays · 7:30 AM", nextEvent: "May 4 — Both services", linkable: true },
  { id: "kids", name: "Kids Ministry", type: "Team", leader: "Joy Pham", members: 22, schedule: "Sundays", nextEvent: "May 4 — Both services", linkable: true },
  { id: "newmember", name: "New Member Class", type: "Class", leader: "Pastor Reese", members: 6, schedule: "Sundays · 10 AM", nextEvent: "May 4 — Week 2" },
];

export function Groups() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-[#4B5563]">Teams, small groups, and classes — reflect how your church actually meets.</p>
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]">
          <Plus className="w-4 h-4" /> New group
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((g) => {
          const inner = (
            <>
              <div className="flex items-start justify-between gap-2">
                <h3>{g.name}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#EEF1F4] text-[#4B5563] whitespace-nowrap">{g.type}</span>
              </div>
              <p className="mt-1 text-sm text-[#9CA3AF]">Led by {g.leader}</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-[#4B5563]">
                  <Users className="w-4 h-4 text-[#9CA3AF]" />
                  <span>{g.members} members</span>
                </div>
                <div className="flex items-center gap-2 text-[#4B5563]">
                  <CalendarDays className="w-4 h-4 text-[#9CA3AF]" />
                  <span>{g.schedule}</span>
                </div>
              </dl>
              {g.nextEvent && (
                <div className="mt-4 pt-4 border-t border-[#EEF1F4]">
                  <div className="text-xs uppercase tracking-wide text-[#9CA3AF]">Next</div>
                  <div className="text-sm text-[#2F2F2F] mt-0.5">{g.nextEvent}</div>
                </div>
              )}
            </>
          );
          const className = "bg-white rounded-2xl border border-[#E5E7EB] p-5 hover:border-[#D1D5DB] transition-colors block";
          return g.linkable ? (
            <Link key={g.id} to={`/teams/${g.id}`} className={className}>{inner}</Link>
          ) : (
            <article key={g.id} className={className}>{inner}</article>
          );
        })}
      </div>
    </div>
  );
}
