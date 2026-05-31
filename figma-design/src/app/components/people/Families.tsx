import { Link } from "react-router";
import { Plus, Users } from "lucide-react";

export const families = [
  { id: "daniels", name: "Daniels Family", members: 5, status: "New visitors", note: "Visited Sunday — three kids." },
  { id: "okafor", name: "Okafor Family", members: 3, status: "Members", note: "Marlene recovering from surgery." },
  { id: "jacobs", name: "Jacobs Family", members: 4, status: "Members", note: "Anna leads hospitality." },
  { id: "hwang", name: "Hwang Family", members: 4, status: "Members", note: "Son starting youth." },
  { id: "rivera", name: "Rivera Family", members: 3, status: "Members", note: "Tom leads setup crew." },
  { id: "smith", name: "Smith Family", members: 6, status: "Members", note: "Hosts Tuesday small group." },
];

export function Families() {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-[#4B5563]">Churches think in families — start there.</p>
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]">
          <Plus className="w-4 h-4" /> Add family
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {families.map((f) => (
          <Link key={f.id} to={`/people/families/${f.id}`} className="bg-white rounded-2xl border border-[#E5E7EB] p-5 hover:border-[#D1D5DB] transition-colors">
            <div className="flex items-start justify-between gap-2">
              <h3>{f.name}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#EEF1F4] text-[#4B5563] whitespace-nowrap">{f.status}</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-sm text-[#4B5563]">
              <Users className="w-4 h-4 text-[#9CA3AF]" />
              {f.members} members
            </div>
            <p className="mt-3 text-sm text-[#4B5563]">{f.note}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
