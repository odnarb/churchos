import { useEffect, useState, type FormEvent } from "react";
import { LuPlus } from "react-icons/lu";

import type { Person, PersonCreateInput, PersonUpdateInput } from "../../../../packages/shared/src/domain.js";

import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { createPerson, loadDashboardData, updatePerson } from "../lib/api";
import type { DashboardData } from "../lib/demoData";
import { personTeamSummary } from "../lib/people";
import type { OperatorSession } from "../lib/session";

interface PeoplePageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

interface PersonDraft {
  email: string;
  name: string;
  phone: string;
  teamIds: string[];
}

function toggleTeam(teamIds: string[], teamId: string) {
  return teamIds.includes(teamId)
    ? teamIds.filter((item) => item !== teamId)
    : [...teamIds, teamId];
}

export function PeoplePage({ navigate, onSignOut, session }: PeoplePageProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createState, setCreateState] = useState<{
    error: string | null;
    status: "idle" | "saving";
  }>({
    status: "idle",
    error: null,
  });
  const [createDraft, setCreateDraft] = useState<PersonDraft>({
    name: "",
    email: "",
    phone: "",
    teamIds: [],
  });
  const [savingPersonId, setSavingPersonId] = useState<string | null>(null);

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
              <p className="eyebrow">People</p>
              <p className="brand-caption">Loading people directory…</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const onCreatePerson = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: PersonCreateInput = {
      name: createDraft.name.trim(),
      email: createDraft.email.trim(),
      phone: createDraft.phone.trim(),
      teamIds: createDraft.teamIds,
    };

    if (
      payload.name.length === 0 ||
      payload.email.length === 0 ||
      payload.phone.length === 0 ||
      payload.teamIds.length === 0
    ) {
      setCreateState({
        status: "idle",
        error: "Name, email, phone, and at least one team are required.",
      });
      return;
    }

    setCreateState({
      status: "saving",
      error: null,
    });

    try {
      const result = await createPerson(payload);

      setData((current) => {
        if (!current) {
          return current;
        }

        return {
          ...current,
          people: [...current.people, result.person],
          activity: [
            {
              id: `local-person-create-${result.person.id}`,
              churchId: result.person.churchId,
              type: "person.created",
              message: `${result.person.name} added to the people directory.`,
              createdAt: result.person.createdAt,
            },
            ...current.activity,
          ],
        };
      });

      setCreateDraft({
        name: "",
        email: "",
        phone: "",
        teamIds: [],
      });
      setCreateState({
        status: "idle",
        error: null,
      });
      setShowCreateForm(false);
    } catch {
      setCreateState({
        status: "idle",
        error: "Something went wrong while creating the person.",
      });
    }
  };

  return (
    <div className="app-shell">
      <div className="app-grid" />
      <OperatorHeader
        caption={data.source === "mock-api" ? "Connected to mock API" : "Using local demo data"}
        eyebrow="People"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />

      <main className="app-layout">
        {data.source !== "mock-api" ? (
          <DemoFallbackNotice message="The people directory is showing local demo data right now. New people and profile changes here may not reflect the backend until the API is running again." />
        ) : null}

        <section className="page-heading">
          <div>
            <h1 className="app-title">People</h1>
            <p className="hero-text">A shepherding timeline for each person — not a contact record.</p>
          </div>
          <button className="primary-button compact-button" onClick={() => setShowCreateForm((current) => !current)} type="button">
            <LuPlus aria-hidden="true" />
            Add person
          </button>
        </section>

        <section className="detail-grid people-directory-grid">
          {showCreateForm ? (
          <article className="detail-panel">
            <div className="panel-head">
              <div>
                <h2>Add person</h2>
              </div>
            </div>

            <form className="detail-form" onSubmit={onCreatePerson}>
              <label className="field">
                <span>Name</span>
                <input
                  onChange={(event) =>
                    setCreateDraft((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Grace Volunteer"
                  type="text"
                  value={createDraft.name}
                />
              </label>

              <label className="field">
                <span>Email</span>
                <input
                  onChange={(event) =>
                    setCreateDraft((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  placeholder="volunteer@gracecommunity.church"
                  type="email"
                  value={createDraft.email}
                />
              </label>

              <label className="field">
                <span>Phone</span>
                <input
                  onChange={(event) =>
                    setCreateDraft((current) => ({
                      ...current,
                      phone: event.target.value,
                    }))
                  }
                  placeholder="(555) 010-1500"
                  type="text"
                  value={createDraft.phone}
                />
              </label>

              <div className="field field-full">
                <span>Teams</span>
                <div className="selector-grid">
                  {data.teams.map((team) => (
                    <label className="selector-chip" key={team.id}>
                      <input
                        checked={createDraft.teamIds.includes(team.id)}
                        onChange={() =>
                          setCreateDraft((current) => ({
                            ...current,
                            teamIds: toggleTeam(current.teamIds, team.id),
                          }))
                        }
                        type="checkbox"
                      />
                      <span>{team.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-actions">
                <button
                  className="primary-button"
                  disabled={createState.status === "saving"}
                  type="submit"
                >
                  {createState.status === "saving" ? "Adding person..." : "Add person"}
                </button>
                <p>Keep the directory close to real operators and recurring volunteers.</p>
              </div>

              {createState.error ? (
                <p className="form-error" role="alert">
                  {createState.error}
                </p>
              ) : null}
            </form>
          </article>
          ) : null}

          <article className="detail-panel detail-panel-wide">
            <div className="panel-head">
              <div>
                <h2>Directory</h2>
              </div>
            </div>

            <div className="task-list">
              {data.people.map((person) => (
                <PersonCard
                  key={person.id}
                  person={person}
                  saving={savingPersonId === person.id}
                  teams={data.teams}
                  onSave={async (payload) => {
                    setSavingPersonId(person.id);

                    const result = await updatePerson(person.id, payload);

                    setData((current) => {
                      if (!current) {
                        return current;
                      }

                      return {
                        ...current,
                        people: current.people.map((item) =>
                          item.id === result.person.id ? result.person : item,
                        ),
                        activity: [
                          {
                            id: `local-person-update-${result.person.id}-${result.person.updatedAt}`,
                            churchId: result.person.churchId,
                            type: "person.updated",
                            message: `${result.person.name} directory profile updated.`,
                            createdAt: result.person.updatedAt,
                          },
                          ...current.activity,
                        ],
                      };
                    });

                    setSavingPersonId(null);
                  }}
                />
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function PersonCard({
  onSave,
  person,
  saving,
  teams,
}: {
  onSave: (payload: PersonUpdateInput) => Promise<void>;
  person: Person;
  saving: boolean;
  teams: DashboardData["teams"];
}) {
  const [draft, setDraft] = useState<PersonDraft>({
    name: person.name,
    email: person.email,
    phone: person.phone,
    teamIds: person.teamIds,
  });

  useEffect(() => {
    setDraft({
      name: person.name,
      email: person.email,
      phone: person.phone,
      teamIds: person.teamIds,
    });
  }, [person]);

  return (
    <article className="task-card">
      <div className="task-card-head">
        <div>
          <h3>{person.name}</h3>
          <p>{person.id}</p>
        </div>
        <span className="status-pill neutral">{personTeamSummary(person, teams)}</span>
      </div>

      <form
        className="detail-form"
        onSubmit={async (event) => {
          event.preventDefault();

          const payload: PersonUpdateInput = {
            name: draft.name.trim(),
            email: draft.email.trim(),
            phone: draft.phone.trim(),
            teamIds: draft.teamIds,
          };

          if (
            payload.name.length === 0 ||
            payload.email.length === 0 ||
            payload.phone.length === 0 ||
            payload.teamIds.length === 0
          ) {
            return;
          }

          await onSave(payload);
        }}
      >
        <label className="field">
          <span>Name</span>
          <input
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                name: event.target.value,
              }))
            }
            type="text"
            value={draft.name}
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            type="email"
            value={draft.email}
          />
        </label>

        <label className="field">
          <span>Phone</span>
          <input
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                phone: event.target.value,
              }))
            }
            type="text"
            value={draft.phone}
          />
        </label>

        <div className="field field-full">
          <span>Teams</span>
          <div className="selector-grid">
            {teams.map((team) => (
              <label className="selector-chip" key={team.id}>
                <input
                  checked={draft.teamIds.includes(team.id)}
                  onChange={() =>
                    setDraft((current) => ({
                      ...current,
                      teamIds: toggleTeam(current.teamIds, team.id),
                    }))
                  }
                  type="checkbox"
                />
                <span>{team.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button className="primary-button" disabled={saving} type="submit">
            {saving ? "Saving..." : "Save person"}
          </button>
          <p>{personTeamSummary({ ...person, teamIds: draft.teamIds }, teams)}</p>
        </div>
      </form>
    </article>
  );
}
