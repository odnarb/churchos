import { useState } from "react";
import { HeartHandshake, X, Calendar, AlertCircle, HandHeart } from "lucide-react";

type Notif = { id: string; icon: React.ReactNode; tone: string; title: string; subtitle: string; when: string; unread: boolean };

const initial: Notif[] = [
  { id: "1", icon: <HeartHandshake className="w-4 h-4" />, tone: "bg-[#FDECEC] text-[#C84747]",
    title: "Care assigned to you", subtitle: "Welcome call to the Daniels Family · Due today", when: "10m", unread: true },
  { id: "2", icon: <X className="w-4 h-4" />, tone: "bg-[#FFF4E5] text-[#C77A2C]",
    title: "Volunteer declined", subtitle: "Daniel P. declined Greeter — Sunday 9 AM", when: "1h", unread: true },
  { id: "3", icon: <Calendar className="w-4 h-4" />, tone: "bg-[#E8F0FB] text-[#3A7BC8]",
    title: "Event changed", subtitle: "Youth Night moved to Youth Hall", when: "3h", unread: true },
  { id: "4", icon: <AlertCircle className="w-4 h-4" />, tone: "bg-[#FDECEC] text-[#C84747]",
    title: "Follow-up overdue", subtitle: "Check on Marlene — 2 days late", when: "yesterday", unread: false },
  { id: "5", icon: <HandHeart className="w-4 h-4" />, tone: "bg-[#EAF7F0] text-[#3FA76B]",
    title: "Volunteer accepted", subtitle: "Anna J. accepted Greeter — Sunday 11 AM", when: "yesterday", unread: false },
];

export function Notifications() {
  const [items, setItems] = useState(initial);

  function markAllRead() {
    setItems((xs) => xs.map((x) => ({ ...x, unread: false })));
  }

  const unread = items.filter((i) => i.unread).length;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1>Notifications</h1>
          <p className="mt-1 text-[#4B5563]">{unread} unread</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="text-sm text-[#4A90E2] hover:underline">
            Mark all as read
          </button>
        )}
      </header>

      <ul className="bg-white rounded-2xl border border-[#E5E7EB] divide-y divide-[#EEF1F4]">
        {items.map((n) => (
          <li key={n.id} className={`flex items-start gap-3 px-5 py-4 ${n.unread ? "bg-[#F7F9FB]" : ""}`}>
            <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${n.tone}`}>{n.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span>{n.title}</span>
                {n.unread && <span className="w-2 h-2 rounded-full bg-[#4A90E2]" />}
              </div>
              <p className="text-sm text-[#4B5563] mt-0.5">{n.subtitle}</p>
            </div>
            <span className="text-xs text-[#9CA3AF] whitespace-nowrap">{n.when}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
