import { useEffect, useState } from 'react';
import { PageScaffold } from '../../components/shared/PageScaffold';
import { useAuth } from '../auth/AuthContext';
import { fetchFollowUpQueue, type FollowUpItem } from './api';

export function FollowUpQueuePage() {
  const { currentChurchId, withFreshAccessToken } = useAuth();
  const [queueItems, setQueueItems] = useState<FollowUpItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const churchId = currentChurchId;

  useEffect(() => {
    const controller = new AbortController();

    const loadQueue = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      if (!churchId) {
        setQueueItems([]);
        setErrorMessage('No primary church is assigned to this account.');
        setIsLoading(false);
        return;
      }

      try {
        const queue = await withFreshAccessToken((accessToken) =>
          fetchFollowUpQueue(churchId, accessToken, controller.signal),
        );
        setQueueItems(queue.items);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Unable to load follow-up queue.';
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadQueue();

    return () => controller.abort();
  }, [churchId, withFreshAccessToken]);

  return (
    <PageScaffold
      eyebrow="Follow-Up Queue"
      title="Post-event and pre-event actions"
      description="Keep a visible queue of tasks that close planning loops and improve team reliability week to week."
    >
      {isLoading ? <p className="text-sm text-ink/70">Loading follow-up queue...</p> : null}
      {errorMessage ? (
        <p className="rounded-xl border border-ember/35 bg-ember/10 px-4 py-3 text-sm text-ink">
          Could not load follow-up items: {errorMessage}
        </p>
      ) : null}

      {!isLoading && !errorMessage && queueItems.length === 0 ? (
        <p className="text-sm text-ink/70">No follow-up items are currently queued.</p>
      ) : null}

      <div className="space-y-3">
        {queueItems.map((item) => (
          <article key={item.id} className="rounded-2xl border border-ink/10 bg-white px-4 py-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <p className="text-base font-semibold text-ink">{item.title}</p>
              <span className="inline-flex rounded-full border border-ink/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink/70">
                Due {item.due}
              </span>
            </div>
            <p className="mt-1 text-sm text-ink/70">Owner: {item.owner}</p>
          </article>
        ))}
      </div>
    </PageScaffold>
  );
}
