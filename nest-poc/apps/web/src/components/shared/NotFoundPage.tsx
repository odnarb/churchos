import { Link } from 'react-router-dom';
import { appRoutes } from '../../lib/routes';

export function NotFoundPage() {
  return (
    <div className="grid min-h-[40vh] place-items-center text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-ink/60">404</p>
        <h2 className="mt-2 text-3xl font-bold text-ink">Page not found</h2>
        <p className="mt-2 text-ink/70">The requested route does not exist in this PoC.</p>
        <Link
          to={appRoutes.dashboard}
          className="mt-5 inline-flex rounded-xl border border-ink/20 bg-ink px-4 py-2 text-sm font-semibold text-white"
        >
          Return to dashboard
        </Link>
      </div>
    </div>
  );
}
