import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  LuActivity,
  LuHeartHandshake,
  LuMail,
  LuPhone,
  LuPlus,
  LuSearch,
  LuUsersRound,
} from "react-icons/lu";

import type { Person, PersonCreateInput, PersonUpdateInput } from "../../../../packages/shared/src/domain.js";

import { DemoFallbackNotice } from "../components/DemoFallbackNotice";
import { OperatorHeader } from "../components/OperatorHeader";
import { AppLoadingShell, EmptyState } from "../components/States";
import { VisibilityBadge } from "../components/Visibility";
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
  const [query, setQuery] = useState("");
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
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
    return <AppLoadingShell caption="Loading people directory..." eyebrow="People" />;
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

  const filteredPeople = data.people.filter((person) => {
    const haystack = [
      person.name,
      person.email,
      person.phone,
      personTeamSummary(person, data.teams),
    ].join(" ").toLowerCase();

    return haystack.includes(query.trim().toLowerCase());
  });
  const selectedPerson =
    data.people.find((person) => person.id === selectedPersonId) ??
    filteredPeople[0] ??
    data.people[0] ??
    null;
  const selectedTeams = selectedPerson
    ? data.teams.filter((team) => selectedPerson.teamIds.includes(team.id))
    : [];
  const selectedTasks = selectedPerson
    ? data.tasks.filter((task) => task.ownerUserId === selectedPerson.id).slice(0, 4)
    : [];
  const selectedAssignments = selectedPerson
    ? data.assignments.filter((assignment) => assignment.assigneeUserId === selectedPerson.id).slice(0, 4)
    : [];
  const selectedActivity = selectedPerson
    ? data.activity
        .filter((activity) => activity.message.toLowerCase().includes(selectedPerson.name.toLowerCase()))
        .slice(0, 4)
    : [];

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

          <section className="people-master-grid detail-panel-wide">
            <article className="people-list-panel">
              <div className="people-search-row">
                <LuSearch aria-hidden="true" />
                <input
                  aria-label="Search people"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search people"
                  type="search"
                  value={query}
                />
              </div>

              <div className="people-list" role="list">
                {filteredPeople.length > 0 ? (
                  filteredPeople.map((person) => (
                    <button
                      className={`people-list-row ${selectedPerson?.id === person.id ? "active" : ""}`}
                      key={person.id}
                      onClick={() => setSelectedPersonId(person.id)}
                      type="button"
                    >
                      <PersonAvatar name={person.name} />
                      <span>
                        <strong>{person.name}</strong>
                        <small>{personTeamSummary(person, data.teams)}</small>
                      </span>
                      {data.tasks.some((task) => task.ownerUserId === person.id && task.status !== "done") ? (
                        <span className="attention-dot attention-rose" aria-label="Open care" />
                      ) : null}
                    </button>
                  ))
                ) : (
                  <EmptyState
                    message="Try another name, email, phone, or team."
                    title="No people match this search"
                  />
                )}
              </div>
            </article>

            <article className="people-profile-panel">
              {selectedPerson ? (
                <>
                  <div className="people-profile-head">
                    <PersonAvatar large name={selectedPerson.name} />
                    <div>
                      <h2>{selectedPerson.name}</h2>
                      <p>{personTeamSummary(selectedPerson, data.teams)}</p>
                    </div>
                    <VisibilityBadge level="team" />
                  </div>

                  <div className="people-contact-row">
                    <span><LuMail aria-hidden="true" /> {selectedPerson.email}</span>
                    <span><LuPhone aria-hidden="true" /> {selectedPerson.phone}</span>
                  </div>

                  <div className="people-profile-sections">
                    <ProfileSection icon={<LuUsersRound aria-hidden="true" />} title="Teams">
                      {selectedTeams.length > 0 ? (
                        <div className="selector-grid">
                          {selectedTeams.map((team) => (
                            <span className="ghost-chip" key={team.id}>{team.name}</span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted">Not connected to a team yet.</p>
                      )}
                    </ProfileSection>

                    <ProfileSection icon={<LuHeartHandshake aria-hidden="true" />} title="Care ownership">
                      {selectedTasks.length > 0 ? (
                        <ul className="subpage-row-list">
                          {selectedTasks.map((task) => (
                            <li key={task.id}>
                              <span>{task.title}</span>
                              <span className={`status-pill ${task.status === "done" ? "green" : task.status === "blocked" ? "warm" : "neutral"}`}>
                                {task.status}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-muted">No care actions owned right now.</p>
                      )}
                    </ProfileSection>

                    <ProfileSection icon={<LuActivity aria-hidden="true" />} title="Serving and activity">
                      {selectedAssignments.length > 0 || selectedActivity.length > 0 ? (
                        <ul className="subpage-row-list">
                          {selectedAssignments.map((assignment) => (
                            <li key={assignment.id}>
                              <span>{assignment.roleName}</span>
                              <span className={`status-pill ${assignment.status === "confirmed" ? "green" : assignment.status === "pending" ? "neutral" : "warm"}`}>
                                {assignment.status}
                              </span>
                            </li>
                          ))}
                          {selectedActivity.map((activity) => (
                            <li key={activity.id}>
                              <span>{activity.message}</span>
                              <span className="text-muted">Recent</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-muted">No recent serving or activity context.</p>
                      )}
                    </ProfileSection>
                  </div>

                  <PersonEditor
                    person={selectedPerson}
                    saving={savingPersonId === selectedPerson.id}
                    teams={data.teams}
                    onSave={async (payload) => {
                      setSavingPersonId(selectedPerson.id);

                      try {
                        const result = await updatePerson(selectedPerson.id, payload);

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
                      } finally {
                        setSavingPersonId(null);
                      }
                    }}
                  />
                </>
              ) : (
                <EmptyState
                  message="Add a person to start building a pastoral profile."
                  title="No people yet"
                />
              )}
            </article>
          </section>
        </section>
      </main>
    </div>
  );
}

function PersonEditor({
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
    <section className="people-editor">
      <div className="panel-head">
        <div>
          <h3>Profile details</h3>
          <p className="detail-copy">Keep contact and ministry-team context current.</p>
        </div>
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
    </section>
  );
}

function PersonAvatar({ large = false, name }: { large?: boolean; name: string }) {
  const initials = name
    .replace(/^The\s+/, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <span className={`operator-avatar people-avatar ${large ? "large" : ""}`} aria-hidden="true">
      {initials}
    </span>
  );
}

function ProfileSection({
  children,
  icon,
  title,
}: {
  children: ReactNode;
  icon: ReactNode;
  title: string;
}) {
  return (
    <section className="profile-section">
      <div className="profile-section-head">
        {icon}
        <h3>{title}</h3>
      </div>
      {children}
    </section>
  );
}
