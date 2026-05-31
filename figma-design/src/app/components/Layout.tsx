import { NavLink, Outlet, Link, useNavigate } from "react-router";
import { LayoutDashboard, CalendarDays, HandHeart, Users, HeartHandshake, Settings, Bell, Activity as ActivityIcon, Menu, X, Church, LogOut } from "lucide-react";
import { useState } from "react";
import { signOut } from "../auth";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/serving", label: "Serving", icon: HandHeart },
  { to: "/people", label: "People", icon: Users },
  { to: "/care", label: "Care", icon: HeartHandshake },
  { to: "/administration", label: "Administration", icon: Settings },
];

export function Layout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function logout() {
    signOut();
    navigate("/login", { replace: true });
  }

  const NavItems = ({ onClick }: { onClick?: () => void }) => (
    <nav className="flex flex-col gap-1">
      {nav.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onClick}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
              isActive ? "bg-[#4A90E2] text-white" : "text-[#4B5563] hover:bg-[#EEF1F4] hover:text-[#2F2F2F]"
            }`
          }
        >
          <Icon className="w-[18px] h-[18px]" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );

  const TopActions = () => (
    <div className="flex items-center gap-1">
      <Link to="/activity" className="p-2 rounded-lg hover:bg-[#EEF1F4] text-[#4B5563]" title="Activity">
        <ActivityIcon className="w-[18px] h-[18px]" />
      </Link>
      <Link to="/notifications" className="relative p-2 rounded-lg hover:bg-[#EEF1F4] text-[#4B5563]" title="Notifications">
        <Bell className="w-[18px] h-[18px]" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#EB5757]" />
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#2F2F2F]">
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#4A90E2] text-white flex items-center justify-center">
            <Church className="w-4 h-4" />
          </div>
          <span>ChurchOS</span>
        </div>
        <div className="flex items-center gap-1">
          <TopActions />
          <button onClick={() => setOpen(!open)} className="p-2 rounded-md hover:bg-[#EEF1F4]">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-0 z-20 top-14 bg-white p-4 overflow-y-auto flex flex-col">
          <NavItems onClick={() => setOpen(false)} />
          <button
            onClick={() => { setOpen(false); logout(); }}
            className="mt-6 flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4B5563] hover:bg-[#EEF1F4] hover:text-[#EB5757]"
          >
            <LogOut className="w-[18px] h-[18px]" /> Sign out
          </button>
        </div>
      )}

      <div className="flex">
        <aside className="hidden lg:flex flex-col w-60 min-h-screen border-r border-[#E5E7EB] bg-white px-4 py-6 sticky top-0">
          <div className="flex items-center gap-2.5 px-2 mb-8">
            <div className="w-9 h-9 rounded-lg bg-[#4A90E2] text-white flex items-center justify-center">
              <Church className="w-5 h-5" />
            </div>
            <div>
              <div>ChurchOS</div>
              <div className="text-xs text-[#9CA3AF]">Grace Community</div>
            </div>
          </div>
          <NavItems />
          <div className="mt-auto pt-6 border-t border-[#E5E7EB]">
            <div className="flex items-center gap-2 px-2">
              <div className="w-9 h-9 rounded-full bg-[#D7F0E2] text-[#3FA76B] flex items-center justify-center shrink-0">
                PR
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate">Pastor Reese</div>
                <div className="text-xs text-[#9CA3AF] truncate">Executive Pastor</div>
              </div>
              <button
                onClick={logout}
                title="Sign out"
                className="p-2 rounded-lg text-[#4B5563] hover:bg-[#EEF1F4] hover:text-[#EB5757] shrink-0"
              >
                <LogOut className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <div className="hidden lg:flex sticky top-0 z-10 items-center justify-end gap-2 h-14 px-8 bg-[#F7F9FB]/90 backdrop-blur border-b border-[#E5E7EB]">
            <TopActions />
          </div>
          <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 lg:py-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
