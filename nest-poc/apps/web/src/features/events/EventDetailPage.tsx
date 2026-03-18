import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageScaffold } from '../../components/shared/PageScaffold';
import { useAuth } from '../auth/AuthContext';
import { appRoutes } from '../../lib/routes';
import { fetchEventById, type EventDetail } from './api';

function formatDateTime(isoDateTime: string): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(isoDateTime));
}

export function EventDetailPage() {
  const { eventId = 'unknown-event' } = useParams();
  const { currentChurchId, withFreshAccessToken } = useAuth();
  const [event, setEvent] = useState<EventDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const churchId = currentChurchId;

  useEffect(() => {
    const controller = new AbortController();

    const loadEvent = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      if (!churchId) {
        setEvent(null);
        setErrorMessage('No primary church is assigned to this account.');
        setIsLoading(false);
        return;
      }

      try {
        const payload = await withFreshAccessToken((accessToken) =>
          fetchEventById(churchId, eventId, accessToken, controller.signal),
        );
        setEvent(payload);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Unable to load event detail.';
        setErrorMessage(message);
        setEvent(null);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadEvent();

    return () => controller.abort();
  }, [churchId, eventId, withFreshAccessToken]);

  return (
    <PageScaffold
      eyebrow="Event Detail"
      title={event ? event.name : `Event ${eventId}`}
      description="Capture event metadata, notes, and execution context before locking the final serving assignments."
    >
      {isLoading ? <p className="text-sm text-ink/70">Loading event details...</p> : null}
      {errorMessage ? (
        <p className="rounded-xl border border-ember/35 bg-ember/10 px-4 py-3 text-sm text-ink">
          Could not load this event: {errorMessage}
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-ink/10 bg-clay/35 p-4">
          <h3 className="text-lg font-semibold text-ink">Event Summary</h3>
          {event ? (
            <div className="mt-2 space-y-1 text-sm text-ink/75">
              <p>{formatDateTime(event.startIso)}</p>
              <p>{event.venue}</p>
              <p>Host team: {event.hostTeam}</p>
              <p>{event.notes}</p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-ink/75">Venue, start time, host team, and communication notes will appear here.</p>
          )}
        </article>
        <article className="rounded-2xl border border-ink/10 bg-mint/30 p-4">
          <h3 className="text-lg font-semibold text-ink">Preparation Tasks</h3>
          {event && event.prepTasks.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/75">
              {event.prepTasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink/75">Checklist items and risk flags can be surfaced for operators.</p>
          )}
        </article>
      </div>

      <div className="mt-6">
        <Link
          to={appRoutes.servingPlan(eventId)}
          className="rounded-xl border border-ink/20 bg-ink px-4 py-2 text-sm font-semibold text-white"
        >
          Open serving plan
        </Link>
      </div>
    </PageScaffold>
  );
}
