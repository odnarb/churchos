import { Check, HeartHandshake, Calendar, Users, HandHeart } from "lucide-react";

type Item = { icon: React.ReactNode; tone: string; who: string; what: string; when: string };

const groups: { day: string; items: Item[] }[] = [
  {
    day: "Today",
    items: [
      { icon: <Check className="w-4 h-4" />, tone: "bg-[#EAF7F0] text-[#3FA76B]", who: "Sarah K.", what: "confirmed Youth Night setup", when: "10m ago" },
      { icon: <HeartHandshake className="w-4 h-4" />, tone: "bg-[#FDECEC] text-[#C84747]", who: "Tom R.", what: "added care item for the Daniels family", when: "1h ago" },
      { icon: <Users className="w-4 h-4" />, tone: "bg-[#E8F0FB] text-[#3A7BC8]", who: "System", what: "added new family: Daniels Family", when: "2h ago" },
    ],
  },
  {
    day: "Yesterday",
    items: [
      { icon: <Check className="w-4 h-4" />, tone: "bg-[#EAF7F0] text-[#3FA76B]", who: "Pastor Mike", what: "marked 'Call Marlene' as complete", when: "4:12 PM" },
      { icon: <HandHeart className="w-4 h-4" />, tone: "bg-[#FFF4E5] text-[#C77A2C]", who: "Anna J.", what: "accepted Greeter — Sunday 11 AM", when: "10:03 AM" },
      { icon: <Calendar className="w-4 h-4" />, tone: "bg-[#E8F0FB] text-[#3A7BC8]", who: "Pastor Reese", what: "updated Sunday Service location", when: "9:14 AM" },
    ],
  },
  {
    day: "This week",
    items: [
      { icon: <HeartHandshake className="w-4 h-4" />, tone: "bg-[#FDECEC] text-[#C84747]", who: "Sarah K.", what: "logged follow-up for the Hwang family", when: "Mon" },
      { icon: <Calendar className="w-4 h-4" />, tone: "bg-[#E8F0FB] text-[#3A7BC8]", who: "Tom R.", what: "created event: Setup Crew", when: "Mon" },
    ],
  },
];

export function Activity() {
  return (
    <div className="space-y-6">
      <header>
        <h1>Activity</h1>
        <p className="mt-1 text-[#4B5563]">Everything that happened across the church this week.</p>
      </header>

      {groups.map((g) => (
        <section key={g.day}>
          <h2 className="mb-3">{g.day}</h2>
          <ul className="bg-white rounded-2xl border border-[#E5E7EB] divide-y divide-[#EEF1F4]">
            {g.items.map((it, i) => (
              <li key={i} className="flex items-center gap-3 px-5 py-3.5">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${it.tone}`}>{it.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm">
                    <span className="text-[#2F2F2F]">{it.who}</span>{" "}
                    <span className="text-[#4B5563]">{it.what}</span>
                  </div>
                </div>
                <span className="text-xs text-[#9CA3AF] whitespace-nowrap">{it.when}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
