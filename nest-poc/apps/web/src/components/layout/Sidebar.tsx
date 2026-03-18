import { NavLink, type NavLinkRenderProps } from 'react-router-dom';
import { primaryNavItems } from '../../lib/routes';

function linkClassName(isActive: boolean) {
  if (isActive) {
    return 'block rounded-xl border border-ink/15 bg-ink px-3 py-3 text-sm font-semibold text-white dark:border-slate-500/70 dark:bg-slate-700';
  }

  return 'block rounded-xl border border-ink/10 bg-white px-3 py-3 text-sm font-medium text-ink/80 transition hover:border-ink/20 hover:text-ink dark:border-slate-600/65 dark:bg-slate-900/75 dark:hover:border-slate-500/85';
}

export function Sidebar() {
  return (
    <aside className="w-full rounded-2xl border border-ink/10 bg-white/80 p-3 shadow-sm lg:w-72 dark:border-slate-600/60 dark:bg-slate-900/70">
      <p className="px-1 text-xs font-semibold uppercase tracking-wide text-ink/60">Operator Workflows</p>
      <nav className="mt-3 space-y-2">
        {primaryNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={(renderProps: NavLinkRenderProps) => linkClassName(renderProps.isActive)}
          >
            <div>{item.label}</div>
            <div className="mt-1 text-xs font-normal text-current/70">{item.description}</div>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
