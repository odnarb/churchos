import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../features/auth/AuthContext';
import { Sidebar } from './Sidebar';

type AppLayoutProps = {
  theme: 'light' | 'dark';
  nextTheme: 'light' | 'dark';
  onThemeToggle: () => void;
};

const titleByPrefix: Array<{ prefix: string; title: string }> = [
  { prefix: '/dashboard', title: 'Dashboard' },
  { prefix: '/calendar', title: 'Calendar' },
  { prefix: '/follow-up', title: 'Follow-Up Queue' },
  { prefix: '/events/', title: 'Event Workspace' },
];

function resolveTitle(pathname: string) {
  const match = titleByPrefix.find((item) => pathname.startsWith(item.prefix));

  return match?.title || 'ChurchOS Nest PoC';
}

export function AppLayout({ theme, nextTheme, onThemeToggle }: AppLayoutProps) {
  const location = useLocation();
  const title = resolveTitle(location.pathname);
  const { user, signOut, activeMemberships, currentChurchId, setCurrentChurchId, currentMembership } = useAuth();
  const [isUpdatingChurch, setIsUpdatingChurch] = useState(false);
  const [churchUpdateError, setChurchUpdateError] = useState<string | null>(null);
  const [churchUpdateSuccess, setChurchUpdateSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!churchUpdateSuccess) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setChurchUpdateSuccess(null);
    }, 2500);

    return () => window.clearTimeout(timeoutId);
  }, [churchUpdateSuccess]);

  const handleChurchChange = async (nextChurchId: string) => {
    if (nextChurchId === currentChurchId) {
      return;
    }

    setIsUpdatingChurch(true);
    setChurchUpdateError(null);
    setChurchUpdateSuccess(null);

    try {
      await setCurrentChurchId(nextChurchId);
      const membership = activeMemberships.find((item) => item.churchId === nextChurchId);
      setChurchUpdateSuccess(`Updated to ${membership?.churchName ?? 'selected church'}.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not switch church context.';
      setChurchUpdateError(message);
    } finally {
      setIsUpdatingChurch(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 md:px-6 md:py-6">
      <header className="mb-4 flex items-start justify-between gap-4 rounded-2xl border border-ink/10 bg-white/75 px-5 py-4 backdrop-blur dark:border-slate-600/60 dark:bg-slate-900/75">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">churchOS PoC</p>
          <h1 className="mt-1 text-2xl font-bold text-ink">{title}</h1>
        </div>

        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onThemeToggle}
            className="inline-flex h-8 items-center rounded-full border border-ink/20 bg-white/85 px-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink transition hover:border-ink/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 dark:border-slate-500/60 dark:bg-slate-900/80 dark:text-slate-100 dark:focus-visible:ring-slate-300/35"
            aria-label={`Switch to ${nextTheme} mode`}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          <div className="hidden text-right md:block">
            {activeMemberships.length > 0 ? (
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink/55">
                Current church
                <select
                  value={currentChurchId ?? ''}
                  disabled={isUpdatingChurch}
                  onChange={(event) => {
                    void handleChurchChange(event.target.value);
                  }}
                  className="mt-1 block w-full rounded-md border border-ink/20 bg-white px-2 py-1 text-sm text-ink outline-none transition focus:border-ink/35 dark:border-slate-500/65 dark:bg-slate-950/75"
                >
                  {activeMemberships.map((membership) => (
                    <option key={membership.id} value={membership.churchId}>
                      {membership.churchName}
                    </option>
                  ))}
                </select>
                {isUpdatingChurch ? <span className="mt-1 block text-[11px] text-ink/60">Updating church...</span> : null}
                {churchUpdateError ? (
                  <span className="mt-1 block text-[11px] normal-case tracking-normal text-ember dark:text-rose-300">
                    {churchUpdateError}
                  </span>
                ) : null}
                {churchUpdateSuccess ? (
                  <span className="mt-1 block text-[11px] normal-case tracking-normal text-emerald-700 dark:text-emerald-300">
                    {churchUpdateSuccess}
                  </span>
                ) : null}
              </label>
            ) : null}
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/55">Signed in</p>
            <p className="text-sm font-medium text-ink">{user?.displayName ?? user?.email}</p>
            {currentMembership ? (
              <p className="text-xs text-ink/60">Role: {currentMembership.roles.join(', ')}</p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => {
              void signOut();
            }}
            className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink transition hover:border-ink/35 dark:border-slate-500/65 dark:bg-slate-900/80"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 lg:flex-row">
        <Sidebar />
        <main className="min-h-[70vh] flex-1 rounded-2xl border border-ink/10 bg-white/80 p-4 shadow-sm md:p-6 dark:border-slate-600/60 dark:bg-slate-900/70">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
