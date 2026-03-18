import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import type { ApiError } from '../../lib/api';
import { appRoutes } from '../../lib/routes';
import { useAuth } from './AuthContext';

type LocationState = {
  from?: {
    pathname?: string;
  };
};

type SignInPageProps = {
  theme: 'light' | 'dark';
  nextTheme: 'light' | 'dark';
  onThemeToggle: () => void;
};

export function SignInPage({ theme, nextTheme, onThemeToggle }: SignInPageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signIn } = useAuth();

  const [email, setEmail] = useState('admin@churchos.dev');
  const [password, setPassword] = useState('password123');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (user) {
    return <Navigate to={appRoutes.dashboard} replace />;
  }

  const fromPath = ((location.state as LocationState | null)?.from?.pathname ?? appRoutes.dashboard) as string;

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await signIn(email, password);
      navigate(fromPath, { replace: true });
    } catch (error) {
      const message = error instanceof Error ? (error as ApiError).message : 'Unable to sign in';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-8">
      <section className="rounded-2xl border border-ink/10 bg-white/90 p-6 shadow-sm backdrop-blur dark:border-slate-600/60 dark:bg-slate-900/82">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink/60">churchOS</p>
          <button
            type="button"
            onClick={onThemeToggle}
            className="inline-flex h-8 items-center rounded-full border border-ink/20 bg-white/85 px-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink transition hover:border-ink/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 dark:border-slate-500/60 dark:bg-slate-900/80 dark:text-slate-100 dark:focus-visible:ring-slate-300/35"
            aria-label={`Switch to ${nextTheme} mode`}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
        <h1 className="mt-2 text-3xl font-bold text-ink">Sign in</h1>
        <p className="mt-2 text-sm text-ink/70">Use a demo operator account to access protected workflows.</p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/65" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm text-ink outline-none ring-0 transition focus:border-ink/35 dark:border-slate-500/65 dark:bg-slate-950/75"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/65" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2 text-sm text-ink outline-none ring-0 transition focus:border-ink/35 dark:border-slate-500/65 dark:bg-slate-950/75"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {errorMessage ? (
            <p className="rounded-xl border border-ember/35 bg-ember/10 px-3 py-2 text-sm text-ink dark:border-rose-400/40 dark:bg-rose-950/45 dark:text-rose-100">
              {errorMessage}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl border border-ink/15 bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="mt-5 rounded-xl border border-ink/10 bg-clay/30 px-3 py-3 text-xs text-ink/70 dark:border-slate-600/60 dark:bg-slate-800/65">
          Demo: admin@churchos.dev / password123
        </div>
      </section>
    </div>
  );
}
