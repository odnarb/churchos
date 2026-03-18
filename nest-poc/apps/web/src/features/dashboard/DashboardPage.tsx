import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageScaffold } from '../../components/shared/PageScaffold';
import { useAuth } from '../auth/AuthContext';
import { fetchDashboardSummary, type DashboardCard } from './api';
import { appRoutes } from '../../lib/routes';

export function DashboardPage() {
  const { currentChurchId, withFreshAccessToken } = useAuth();
  const [cards, setCards] = useState<DashboardCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const churchId = currentChurchId;

  useEffect(() => {
    const controller = new AbortController();

    const loadSummary = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      if (!churchId) {
        setCards([]);
        setErrorMessage('No primary church is assigned to this account.');
        setIsLoading(false);
        return;
      }

      try {
        const summary = await withFreshAccessToken((accessToken) =>
          fetchDashboardSummary(churchId, accessToken, controller.signal),
        );
        setCards(summary.cards);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Unable to load dashboard summary.';
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadSummary();

    return () => controller.abort();
  }, [churchId, withFreshAccessToken]);

  return (
    <PageScaffold
      eyebrow="Dashboard"
      title="Operator control center"
      description="Start each planning cycle with visibility into upcoming events, assignment gaps, and follow-up work."
    >
      {isLoading ? <p className="text-sm text-ink/70">Loading dashboard...</p> : null}
      {errorMessage ? (
        <p className="rounded-xl border border-ember/35 bg-ember/10 px-4 py-3 text-sm text-ink">
          Could not load dashboard data: {errorMessage}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.key} className="rounded-2xl border border-ink/10 bg-clay/35 p-4">
            <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{card.detail}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to={appRoutes.calendar}
          className="rounded-xl border border-ink/20 bg-ink px-4 py-2 text-sm font-semibold text-white"
        >
          Open calendar
        </Link>
        <Link
          to={appRoutes.followUp}
          className="rounded-xl border border-ink/20 bg-white px-4 py-2 text-sm font-semibold text-ink"
        >
          Review follow-up queue
        </Link>
      </div>
    </PageScaffold>
  );
}
