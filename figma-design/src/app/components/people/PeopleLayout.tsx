import { NavLink, Outlet } from "react-router";

const tabs = [
  { to: "/people", label: "People", end: true },
  { to: "/people/families", label: "Families" },
  { to: "/people/groups", label: "Groups" },
];

export function PeopleLayout() {
  return (
    <div className="space-y-6">
      <header>
        <h1>People</h1>
        <p className="mt-1 text-[#4B5563]">Relational awareness — people, families, and groups.</p>
      </header>

      <div className="border-b border-[#E5E7EB] flex gap-1">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) =>
              `px-4 py-2 -mb-px border-b-2 transition-colors ${
                isActive
                  ? "border-[#4A90E2] text-[#2F2F2F]"
                  : "border-transparent text-[#4B5563] hover:text-[#2F2F2F]"
              }`
            }
          >
            {t.label}
          </NavLink>
        ))}
      </div>

      <Outlet />
    </div>
  );
}
