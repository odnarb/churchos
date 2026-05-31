import { useEffect, useState, type FormEvent } from "react";

import type { Team } from "../../../../packages/shared/src/domain.js";

import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { createTeam, loadDashboardData, updateTeam } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import type { OperatorSession } from "../lib/session";

interface TeamsPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

export function TeamsPage({ navigate, onSignOut, session }: TeamsPageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [createName, setCreateName] = useState("");
  const [createState, setCreateState] = useState<{
    error: string | null;
    status: "idle" | "saving";
  }>({
    status: "idle",
    error: null,
  });
  const [savingTeamId, setSavingTeamId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    void loadDashboardData().then((nextData) => {
      if (!cancelled) {
        setData(nextData);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!data) {
    return (
      <div className="app-shell">
        <div className="app-grid" />
        <header className="app-topbar">
          <div className="brand-block">
            <span className="brand-mark">
              <img alt="" src="/churchOS-logo.png" />
            </span>
            <div>
              <p className="eyebrow">Teams</p>
              <p className="brand-caption">Loading team workspace…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const onCreateTeam = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = createName.trim();

    if (name.length === 0) {
      setCreateState({
        status: "idle",
        error: "Team name is required before creating a team.",
      });
      return;
    }

    setCreateState({
      status: "saving",
      error: null,
    });

    try {
      const result = await createTeam({ name });

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          teams: [...current.teams, result.team],
          activity: [
            {
              id: `local-team-create-${result.team.id}`,
              churchId: result.team.churchId,
              type: "team.created",
              message: `${result.team.name} team added.`,
              createdAt: result.team.createdAt,
            },
            ...current.activity,
          ],
        };
      });

      setCreateName("");
      setCreateState({
        status: "idle",
        error: null,
      });
    } catch {
      setCreateState({
        status: "idle",
        error: "Something went wrong while creating the team.",
      });
    }
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="Teams"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />

      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The teams workspace is showing local demo data right now. New teams and ownership changes here may not reflect the backend until the API is running again." />
        ) : null}

        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Team Management</p>
            <h1 className="app-title">Shape the groups that own real church work.</h1>
            <p className="hero-text">
              Teams give events, staffing, and tasks a stable ownership layer. Keep the list small,
              legible, and operationally real.
            </p>
          </div>

          <div className="detail-stat-grid">
            <DetailStat label="Teams" value={String(data.teams.length)} />
            <DetailStat label="Events" value={String(data.events.length)} />
            <DetailStat label="Open tasks" value={String(data.tasks.filter((task) => task.status !== "done").length)} />
            <DetailStat label="Source" value={data.source === "mock-api" ? "Live mock" : "Demo"} />
          </div>
        </section>

        <section className="detail-grid">
          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <p className="section-label">Create team</p>
                <h2>Add a team before events start depending on it</h2>
              </div>
            </div>

            <form className="detail-form" onSubmit={onCreateTeam}>
              <label className="field field-full">
                <span>Team name</span>
                <input
                  onChange={(event) => {
                    setCreateName(event.target.value);
                    setCreateState((current) => ({ ...current, error: null }));
                  }}
                  placeholder="Facilities"
                  type="text"
                  value={createName}
                />
              </label>

              <div className="form-actions">
                <button
                  className="primary-button"
                  disabled={createState.status === "saving"}
                  type="submit"
                >
                  {createState.status === "saving" ? "Adding team..." : "Add team"}
                </button>
                <p>Keep teams broad enough to own work, but not so broad they stop meaning anything.</p>
              </div>

              {createState.error ? (
                <p className="form-error" role="alert">
                  {createState.error}
                </p>
              ) : null}
            </form>
          </article>

          <article className="detail-panel detail-panel-contrast">
            <div className="panel-head">
              <div>
                <p className="section-label">Operator note</p>
                <h2>Teams are ownership lanes, not org-chart trivia</h2>
              </div>
            </div>
            <ul className="detail-list">
              <li>Only create a team when it owns recurring events, tasks, or staffing.</li>
              <li>Rename teams when ministry language changes, instead of spawning duplicates.</li>
              <li>Let events and tasks attach to a team that clearly signals accountability.</li>
            </ul>
          </article>

          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <p className="section-label">Existing teams</p>
                <h2>Edit names without losing the ownership thread</h2>
              </div>
            </div>

            <div className="task-list">
              {data.teams.map((team) => (
                <TeamCard
                  eventCount={data.events.filter((event) => event.teamId === team.id).length}
                  key={team.id}
                  onSave={async (name) => {
                    setSavingTeamId(team.id);

                    const result = await updateTeam(team.id, { name });

                    setData((current) => {
                      if (!current) {
                        return current;
                      }

                      return {
                        ...current,
                        teams: current.teams.map((item) =>
                          item.id === result.team.id ? result.team : item,
                        ),
                        activity: [
                          {
                            id: `local-team-update-${result.team.id}-${Date.now()}`,
                            churchId: result.team.churchId,
                            type: "team.updated",
                            message: `${result.team.name} team updated.`,
                            createdAt: new Date().toISOString(),
                          },
                          ...current.activity,
                        ],
                      };
                    });

                    setSavingTeamId(null);
                  }}
                  openTaskCount={
                    data.tasks.filter(
                      (task) => task.teamId === team.id && task.status !== "done",
                    ).length
                  }
                  saving={savingTeamId === team.id}
                  team={team}
                />
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <article className="detail-stat">
      <p className="section-label">{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

function TeamCard({
  eventCount,
  onSave,
  openTaskCount,
  saving,
  team,
}: {
  eventCount: number;
  onSave: (name: string) => Promise<void>;
  openTaskCount: number;
  saving: boolean;
  team: Team;
}) {
  const [draftName, setDraftName] = useState(team.name);

  useEffect(() => {
    setDraftName(team.name);
  }, [team.name]);

  return (
    <article className="task-card">
      <div className="task-card-head">
        <div>
          <h3>{team.name}</h3>
          <p>{team.slug}</p>
        </div>
        <span className="status-pill neutral">{eventCount} event(s)</span>
      </div>

      <form
        className="detail-form"
        onSubmit={async (event) => {
          event.preventDefault();

          const name = draftName.trim();

          if (name.length === 0) {
            return;
          }

          await onSave(name);
        }}
      >
        <label className="field field-full">
          <span>Team name</span>
          <input
            onChange={(event) => setDraftName(event.target.value)}
            type="text"
            value={draftName}
          />
        </label>

        <div className="form-actions">
          <button className="primary-button" disabled={saving} type="submit">
            {saving ? "Saving..." : "Save team"}
          </button>
          <p>{openTaskCount} open task(s) currently point at this team.</p>
        </div>
      </form>
    </article>
  );
}
