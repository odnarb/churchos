import { useEffect, useState } from 'react';
import { PageScaffold } from '../../components/shared/PageScaffold';
import { useAuth } from '../auth/AuthContext';
import { fetchTeams, type TeamSummary } from './api';

export function TeamsPage() {
  const { currentChurchId, withFreshAccessToken } = useAuth();
  const [teams, setTeams] = useState<TeamSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const churchId = currentChurchId;

  useEffect(() => {
    const controller = new AbortController();

    const loadTeams = async () => {
      setIsLoading(true);
      setErrorMessage(null);

      if (!churchId) {
        setTeams([]);
        setErrorMessage('No primary church is assigned to this account.');
        setIsLoading(false);
        return;
      }

      try {
        const items = await withFreshAccessToken((accessToken) =>
          fetchTeams(churchId, accessToken, controller.signal),
        );
        setTeams(items);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message = error instanceof Error ? error.message : 'Unable to load teams.';
        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadTeams();

    return () => controller.abort();
  }, [churchId, withFreshAccessToken]);

  return (
    <PageScaffold
      eyebrow="Teams"
      title="Ministry teams"
      description="View the serving teams active in your church. Each team coordinates volunteers for specific ministry areas."
    >
      {isLoading ? <p className="text-sm text-ink/70">Loading teams...</p> : null}
      {errorMessage ? (
        <p className="rounded-xl border border-ember/35 bg-ember/10 px-4 py-3 text-sm text-ink">
          Could not load teams: {errorMessage}
        </p>
      ) : null}

      {!isLoading && !errorMessage && teams.length === 0 ? (
        <p className="text-sm text-ink/70">No teams are defined for this church yet.</p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {teams.map((team) => (
          <article
            key={team.id}
            className="rounded-2xl border border-ink/10 bg-white px-5 py-4"
          >
            <h3 className="text-base font-semibold text-ink">{team.name}</h3>
            <p className="mt-1 text-sm text-ink/70">{team.description}</p>
          </article>
        ))}
      </div>
    </PageScaffold>
  );
}
