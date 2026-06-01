import { useEffect, useState } from "react";

import { AppLink } from "../components/AppLink";
import {
  loadPublicAssignmentResponseWorkspace,
  respondToAssignmentPublic,
  type PublicAssignmentResponseWorkspace,
} from "../lib/api";

interface AssignmentResponsePageProps {
  assignmentId: string;
  navigate: (pathname: string) => void;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function AssignmentResponsePage({
  assignmentId,
  navigate,
}: AssignmentResponsePageProps) {
  const [data, setData] = useState<PublicAssignmentResponseWorkspace | null | undefined>(undefined);
  const [submitState, setSubmitState] = useState<"idle" | "saving">("idle");

  useEffect(() => {
    let cancelled = false;

    void loadPublicAssignmentResponseWorkspace(assignmentId).then((nextData) => {
      if (!cancelled) {
        setData(nextData);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [assignmentId]);

  if (data === undefined) {
    return (
      <div className="signin-shell">
        <div className="page-grid" />
        <main className="signin-layout">
          <section className="signin-panel">
            <div className="brand-block">
              <span className="brand-mark">
                <img alt="" src="/churchOS-logo.png" />
              </span>
              <div>
                <p className="eyebrow">churchOS</p>
                <p className="brand-caption">Loading volunteer response page...</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="signin-shell">
        <div className="page-grid" />
        <main className="signin-layout">
          <section className="signin-panel">
            <div className="brand-block">
              <span className="brand-mark">
                <img alt="" src="/churchOS-logo.png" />
              </span>
              <div>
                <p className="eyebrow">churchOS</p>
                <p className="brand-caption">Assignment not found</p>
              </div>
            </div>
            <div className="signin-copy">
              <h1>This response link is no longer active.</h1>
              <p className="hero-text">
                The assignment could not be found in the current prototype dataset.
              </p>
            </div>
            <div className="signin-actions">
              <AppLink className="primary-button" href="/" navigate={navigate}>
                Return to churchOS
              </AppLink>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const canRespond =
    data.assignment.status === "pending" &&
    data.assignment.assigneeUserId !== null &&
    data.latestResponse === null;
  const responderLabel = data.assignee?.name ?? "Volunteer";

  return (
    <div className="signin-shell">
      <div className="page-grid" />
      <main className="signin-layout">
        <section className="signin-panel">
          <div className="brand-block">
            <span className="brand-mark">
              <img alt="" src="/churchOS-logo.png" />
            </span>
            <div>
              <p className="eyebrow">churchOS Volunteer Reply</p>
              <p className="brand-caption">{data.event.title}</p>
            </div>
          </div>

          <div className="signin-copy">
            <h1>{data.assignment.roleName}</h1>
            <p className="hero-text">
              {data.assignee
                ? `${data.assignee.name}, this page lets you respond to a serving request without going through a text chain.`
                : "This assignment no longer has an active assignee in the current prototype state."}
            </p>
            <p className="detail-copy">
              Your reply updates the churchOS operator view for Grace Community Church. If anything
              looks wrong, contact your ministry leader before responding.
            </p>
          </div>

          <article className="task-card">
            <div className="task-card-head">
              <div>
                <h3>{data.event.title}</h3>
                <p>{data.team?.name ?? "General coordination"}</p>
              </div>
              <span className={`status-pill ${data.assignment.status === "confirmed" ? "cool" : data.assignment.status === "pending" ? "neutral" : "warm"}`}>
                {data.assignment.status}
              </span>
            </div>
            <p>{data.event.notes}</p>
            <small>{`${formatDate(data.event.startsAt)} at ${data.event.location}`}</small>
          </article>

          {data.latestResponse ? (
            <article className="task-card">
              <div className="task-card-head">
                <div>
                  <h3>Response recorded</h3>
                  <p>{`${data.latestResponse.response} by ${data.latestResponse.responderLabel}`}</p>
                </div>
                <span
                  className={`status-pill ${
                    data.latestResponse.response === "confirmed" ? "cool" : "warm"
                  }`}
                >
                  {data.latestResponse.response}
                </span>
              </div>
              <small>{formatDate(data.latestResponse.respondedAt)}</small>
            </article>
          ) : null}

          <div className="signin-actions">
            <button
              className="primary-button"
              disabled={!canRespond || submitState === "saving"}
              onClick={async () => {
                setSubmitState("saving");
                const result = await respondToAssignmentPublic(assignmentId, {
                  response: "confirmed",
                  responderLabel,
                });
                setData((current) =>
                  current
                    ? {
                        ...current,
                        assignment: result.assignment,
                        latestResponse: result.response,
                      }
                    : current,
                );
                setSubmitState("idle");
              }}
              type="button"
            >
              {submitState === "saving" ? "Saving..." : "Yes, I can serve"}
            </button>
            <button
              className="secondary-button"
              disabled={!canRespond || submitState === "saving"}
              onClick={async () => {
                setSubmitState("saving");
                const result = await respondToAssignmentPublic(assignmentId, {
                  response: "declined",
                  responderLabel,
                });
                setData((current) =>
                  current
                    ? {
                        ...current,
                        assignment: result.assignment,
                        latestResponse: result.response,
                        assignee: null,
                      }
                    : current,
                );
                setSubmitState("idle");
              }}
              type="button"
            >
              {submitState === "saving" ? "Saving..." : "No, I can't serve"}
            </button>
          </div>

          <p className="detail-copy">
            {canRespond
              ? "This is a prototype volunteer response surface. Your reply is recorded immediately in the operator system."
              : "No further action is needed on this assignment from this page."}
          </p>
        </section>
      </main>
    </div>
  );
}
