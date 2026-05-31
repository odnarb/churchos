import { useState } from "react";
import { Check, X, AlertCircle, Plus } from "lucide-react";

type Status = "confirmed" | "pending" | "declined" | "unfilled";

type Role = { id: string; name: string; person?: string; status: Status };
type Plan = { id: string; event: string; date: string; roles: Role[] };

const initial: Plan[] = [
  {
    id: "1",
    event: "Sunday Service — 9 AM",
    date: "Sun · May 4",
    roles: [
      { id: "a", name: "Greeter", person: "Anna J.", status: "confirmed" },
      { id: "b", name: "Greeter", person: "Daniel P.", status: "pending" },
      { id: "c", name: "Greeter", status: "unfilled" },
      { id: "d", name: "Worship Lead", person: "Marcus L.", status: "confirmed" },
    ],
  },
  {
    id: "2",
    event: "Setup Crew",
    date: "Sat · May 3",
    roles: [
      { id: "e", name: "Lead", person: "Tom R.", status: "confirmed" },
      { id: "f", name: "Helper", status: "unfilled" },
      { id: "g", name: "Helper", status: "unfilled" },
    ],
  },
  {
    id: "3",
    event: "Youth Night",
    date: "Thu · May 1",
    roles: [
      { id: "h", name: "Lead", person: "Sarah K.", status: "confirmed" },
      { id: "i", name: "Snacks", person: "Hwang Family", status: "pending" },
    ],
  },
];

export function Serving() {
  const [plans, setPlans] = useState(initial);

  function setStatus(planId: string, roleId: string, status: Status) {
    setPlans((ps) =>
      ps.map((p) =>
        p.id !== planId ? p : { ...p, roles: p.roles.map((r) => (r.id === roleId ? { ...r, status } : r)) },
      ),
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>Serving</h1>
          <p className="mt-1 text-[#4B5563]">One tap to confirm. Gaps stay highlighted until filled.</p>
        </div>
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4A90E2] text-white text-sm hover:bg-[#3A7BC8]">
          <Plus className="w-4 h-4" /> New serving plan
        </button>
      </header>

      <div className="space-y-4">
        {plans.map((plan) => {
          const unfilled = plan.roles.filter((r) => r.status === "unfilled").length;
          return (
            <section key={plan.id} className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#EEF1F4]">
                <div>
                  <h2>{plan.event}</h2>
                  <p className="text-sm text-[#9CA3AF]">{plan.date}</p>
                </div>
                {unfilled > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-sm px-2.5 py-1 rounded-full bg-[#FFF4E5] text-[#C77A2C]">
                    <AlertCircle className="w-3.5 h-3.5" /> {unfilled} unfilled
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm px-2.5 py-1 rounded-full bg-[#EAF7F0] text-[#3FA76B]">
                    Fully staffed
                  </span>
                )}
              </div>

              <ul className="divide-y divide-[#EEF1F4]">
                {plan.roles.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                    <div className="flex-1 min-w-0">
                      <div>{r.name}</div>
                      <div className="text-sm text-[#9CA3AF]">
                        {r.person ?? <span className="text-[#C77A2C]">Needs a volunteer</span>}
                      </div>
                    </div>

                    <StatusPill status={r.status} />

                    {r.status === "pending" && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setStatus(plan.id, r.id, "confirmed")}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-sm hover:bg-emerald-700"
                        >
                          <Check className="w-3.5 h-3.5" /> Confirm
                        </button>
                        <button
                          onClick={() => setStatus(plan.id, r.id, "declined")}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-sm hover:bg-[#F7F9FB]"
                        >
                          <X className="w-3.5 h-3.5" /> Decline
                        </button>
                      </div>
                    )}

                    {r.status === "unfilled" && (
                      <button className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-sm hover:bg-[#F7F9FB]">
                        Assign
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: Status }) {
  const map: Record<Status, string> = {
    confirmed: "bg-[#EAF7F0] text-[#3FA76B]",
    pending: "bg-[#FFF4E5] text-[#C77A2C]",
    declined: "bg-[#EEF1F4] text-[#4B5563]",
    unfilled: "bg-[#FDECEC] text-[#C84747]",
  };
  const label: Record<Status, string> = {
    confirmed: "Confirmed",
    pending: "Awaiting reply",
    declined: "Declined",
    unfilled: "Unfilled",
  };
  return <span className={`text-xs px-2.5 py-1 rounded-full ${map[status]}`}>{label[status]}</span>;
}
