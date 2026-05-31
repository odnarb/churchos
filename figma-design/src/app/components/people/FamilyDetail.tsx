import { Link, useParams } from "react-router";
import { ArrowLeft, HeartHandshake, HandHeart, UsersRound, MessageCircle } from "lucide-react";
import { families } from "./Families";
import { Visibility, RestrictedPlaceholder } from "../Visibility";

const detail = {
  daniels: {
    parents: ["Greg Daniels", "Maya Daniels"],
    children: ["Eli (14)", "Sam (10)", "June (6)"],
    groups: ["Welcome Path"],
    serving: [],
    care: [
      { text: "Welcome call this week", owner: "Pastor Reese", level: "pastoral" as const },
      { text: "Invite to dinner with the Smiths", owner: "Anna J.", level: "team" as const },
    ],
    notes: [{ date: "Apr 27", text: "Visited Sunday — three kids, oldest interested in youth.", level: "leadership" as const }],
    activity: [
      ["Sarah K.", "added a care item", "yesterday"],
      ["System", "marked as new visitors", "Apr 27"],
    ] as [string, string, string][],
  },
};

export function FamilyDetail() {
  const { id } = useParams();
  const family = families.find((f) => f.id === id) ?? families[0];
  const d = detail.daniels;

  return (
    <div className="space-y-6">
      <Link to="/people/families" className="inline-flex items-center gap-1 text-sm text-[#4B5563] hover:text-[#2F2F2F]">
        <ArrowLeft className="w-4 h-4" /> All families
      </Link>

      <header className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1>{family.name}</h1>
            <p className="mt-1 text-[#4B5563]">{family.members} members · {family.status}</p>
          </div>
          <Visibility level="team" />
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Parents">
          <ul className="space-y-2">{d.parents.map((p) => <li key={p}>{p}</li>)}</ul>
        </Card>
        <Card title="Children">
          <ul className="space-y-2">{d.children.map((p) => <li key={p}>{p}</li>)}</ul>
        </Card>

        <Card title="Groups" icon={<UsersRound className="w-4 h-4" />}>
          {d.groups.length === 0 ? <p className="text-sm text-[#9CA3AF]">Not in any group yet.</p> :
            <ul className="space-y-2">{d.groups.map((g) => <li key={g} className="text-sm">{g}</li>)}</ul>}
        </Card>

        <Card title="Serving" icon={<HandHeart className="w-4 h-4" />}>
          {d.serving.length === 0 ? <p className="text-sm text-[#9CA3AF]">No serving roles assigned.</p> : null}
        </Card>

        <Card title="Care actions" icon={<HeartHandshake className="w-4 h-4" />} className="lg:col-span-2">
          <ul className="space-y-2">
            {d.care.map((c, i) => (
              <li key={i} className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FDECEC]">
                <span className="text-sm text-[#A33A3A]">{c.text}</span>
                <div className="flex items-center gap-2">
                  <Visibility level={c.level} showLabel={false} />
                  <span className="text-xs text-[#4B5563]">Owner: {c.owner}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Notes" icon={<MessageCircle className="w-4 h-4" />} className="lg:col-span-2">
          <ul className="space-y-2">
            {d.notes.map((n, i) => (
              <li key={i} className="bg-[#F7F9FB] rounded-lg p-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-[#9CA3AF]">{n.date}</span>
                  <Visibility level={n.level} />
                </div>
                <div className="text-sm">{n.text}</div>
              </li>
            ))}
            <li>
              <RestrictedPlaceholder summary="1 pastoral note is hidden from your view." />
            </li>
          </ul>
        </Card>

        <Card title="Recent activity" className="lg:col-span-2">
          <ul className="space-y-2 text-sm">
            {d.activity.map(([who, what, when], i) => (
              <li key={i} className="flex items-baseline gap-2 text-[#4B5563]">
                <span className="text-[#2F2F2F]">{who}</span>
                <span className="flex-1 truncate">{what}</span>
                <span className="text-xs text-[#9CA3AF] whitespace-nowrap">{when}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, icon, children, className }: { title: string; icon?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`bg-white rounded-2xl border border-[#E5E7EB] p-5 ${className ?? ""}`}>
      <div className="flex items-center gap-1.5 text-[#4B5563] mb-3">
        {icon}
        <h3>{title}</h3>
      </div>
      {children}
    </section>
  );
}
