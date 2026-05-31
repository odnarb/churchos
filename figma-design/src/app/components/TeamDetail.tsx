import { Link, useParams } from "react-router";
import { ArrowLeft, CalendarDays, HandHeart, HeartHandshake, Users } from "lucide-react";

const teams: Record<string, { name: string; leader: string; members: number; description: string }> = {
  worship: { name: "Worship Team", leader: "Marcus L.", members: 11, description: "Sunday worship and midweek prayer." },
  hospitality: { name: "Hospitality", leader: "Anna Jacobs", members: 14, description: "Greeters, coffee, welcome desk." },
  kids: { name: "Kids Ministry", leader: "Joy Pham", members: 22, description: "Nursery through 5th grade." },
  prayer: { name: "Prayer Team", leader: "Marlene Okafor", members: 9, description: "Wednesday prayer + on-call prayer." },
};

export function TeamDetail() {
  const { id = "worship" } = useParams();
  const team = teams[id] ?? teams.worship;

  return (
    <div className="space-y-6">
      <Link to="/people/groups" className="inline-flex items-center gap-1 text-sm text-[#4B5563] hover:text-[#2F2F2F]">
        <ArrowLeft className="w-4 h-4" /> All teams & groups
      </Link>

      <header className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
        <h1>{team.name}</h1>
        <p className="mt-1 text-[#4B5563]">Led by {team.leader} · {team.members} members</p>
        <p className="mt-3 text-[#4B5563]">{team.description}</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Upcoming events" icon={<CalendarDays className="w-4 h-4" />}>
          <ul className="divide-y divide-[#EEF1F4]">
            {[
              ["Wed Apr 30", "Midweek Prayer", "6:30 PM"],
              ["Sun May 4", "Sunday Service — 9 AM", "9:00 AM"],
              ["Sun May 4", "Sunday Service — 11 AM", "11:00 AM"],
            ].map(([d, t, time], i) => (
              <li key={i} className="flex items-center justify-between py-3">
                <div>
                  <div className="text-sm">{t}</div>
                  <div className="text-xs text-[#9CA3AF]">{d} · {time}</div>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#EAF7F0] text-[#3FA76B]">Staffed</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Volunteer coverage" icon={<HandHeart className="w-4 h-4" />}>
          <div className="space-y-3">
            {[
              ["This Sunday", 90],
              ["Next Sunday", 70],
              ["May 18", 50],
            ].map(([label, pct], i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{label as string}</span>
                  <span className="text-[#4B5563]">{pct as number}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#EEF1F4] overflow-hidden">
                  <div
                    className={`h-full ${(pct as number) >= 80 ? "bg-[#6FCF97]" : (pct as number) >= 60 ? "bg-[#F2A65A]" : "bg-[#EB5757]"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Open care actions" icon={<HeartHandshake className="w-4 h-4" />}>
          <ul className="space-y-2">
            <li className="text-sm bg-[#FDECEC] text-[#A33A3A] rounded-lg px-3 py-2">Check on Marlene (recovering)</li>
            <li className="text-sm bg-[#FDECEC] text-[#A33A3A] rounded-lg px-3 py-2">Reach out to a worship volunteer who declined twice</li>
          </ul>
        </Card>

        <Card title="Members" icon={<Users className="w-4 h-4" />}>
          <p className="text-sm text-[#4B5563]">{team.members} active members</p>
          <button className="mt-3 text-sm text-[#4A90E2] hover:underline">View roster →</button>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl border border-[#E5E7EB] p-5">
      <div className="flex items-center gap-1.5 text-[#4B5563] mb-3">
        {icon}
        <h3>{title}</h3>
      </div>
      {children}
    </section>
  );
}
