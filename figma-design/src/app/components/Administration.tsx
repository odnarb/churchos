import { Link } from "react-router";
import { Store, Settings, Users, Shield, CreditCard, Bell } from "lucide-react";

const sections = [
  { to: "/administration/marketplace", icon: Store, title: "Marketplace", desc: "Browse plugins that extend ChurchOS.", badge: "New" },
  { to: "#", icon: Users, title: "Team & roles", desc: "Manage staff, ministry leaders, and access." },
  { to: "#", icon: Shield, title: "Visibility & permissions", desc: "Pastoral, leadership, team, public defaults." },
  { to: "#", icon: Bell, title: "Notification rules", desc: "What pages people, what stays in-app." },
  { to: "#", icon: CreditCard, title: "Billing", desc: "Plan, invoices, payment method." },
  { to: "#", icon: Settings, title: "Workspace settings", desc: "Church profile, time zone, branding." },
];

export function Administration() {
  return (
    <div className="space-y-6">
      <header>
        <h1>Administration</h1>
        <p className="mt-1 text-[#4B5563]">Configuration lives here so the rest of the app can stay focused on people.</p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map(({ to, icon: Icon, title, desc, badge }) => (
          <Link
            key={title}
            to={to}
            className="bg-white rounded-2xl border border-[#E5E7EB] p-5 hover:border-[#D1D5DB] transition-colors"
          >
            <div className="flex items-start justify-between">
              <span className="w-9 h-9 rounded-lg bg-[#EEF1F4] text-[#4B5563] flex items-center justify-center">
                <Icon className="w-[18px] h-[18px]" />
              </span>
              {badge && <span className="text-xs px-2 py-0.5 rounded-full bg-[#E8F0FB] text-[#3A7BC8]">{badge}</span>}
            </div>
            <h3 className="mt-3">{title}</h3>
            <p className="mt-1 text-sm text-[#4B5563]">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
