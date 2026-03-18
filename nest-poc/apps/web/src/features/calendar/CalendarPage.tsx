import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageScaffold } from '../../components/shared/PageScaffold';
import { useAuth } from '../auth/AuthContext';
import { fetchEvents, type EventSummary } from '../events/api';
import { appRoutes } from '../../lib/routes';

function formatStart(isoDateTime: string): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(isoDateTime));
}

export function CalendarPage() {
  const { currentChurchId, withFreshAccessToken } = useAuth();
  const [events, setEvents] = useState<EventSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const churchId = currentChurchId;

  useEffect(() => {
    const controller = new AbortController();

    const loadEvents = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      if (!churchId) {
        setEvents([]);
        setErrorMessage('No primary church is assigned to this account.');
        setIsLoading(false);
        return;
      }

      try {
        const items = await withFreshAccessToken((accessToken) =>
          fetchEvents(churchId, accessToken, controller.signal),
        );
        setEvents(items);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Unable to load events.';
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadEvents();

    return () => controller.abort();
  }, [churchId, withFreshAccessToken]);

  return (
    <PageScaffold
      eyebrow="Calendar"
      title="Weekly schedule"
      description="Track events, jump into event detail, and move directly into serving plan workflows from the same calendar context."
    >
      {isLoading ? <p className="text-sm text-ink/70">Loading events...</p> : null}
      {errorMessage ? (
        <p className="rounded-xl border border-ember/35 bg-ember/10 px-4 py-3 text-sm text-ink">
          Could not load events: {errorMessage}
        </p>
      ) : null}

      {!isLoading && !errorMessage && events.length === 0 ? (
        <p className="text-sm text-ink/70">No events are scheduled yet.</p>
      ) : null}

      <div className="space-y-3">
        {events.map((event) => (
          <article
            key={event.id}
            className="flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="text-base font-semibold text-ink">{event.name}</p>
              <p className="text-sm text-ink/70">
                {formatStart(event.startIso)} • {event.venue}
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                to={appRoutes.eventDetail(event.id)}
                className="rounded-lg border border-ink/20 bg-ink px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white"
              >
                Event detail
              </Link>
              <Link
                to={appRoutes.servingPlan(event.id)}
                className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink"
              >
                Serving plan
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageScaffold>
  );
}
