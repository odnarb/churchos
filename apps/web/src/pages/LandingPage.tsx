import { useState, type FormEvent } from "react";

import type { EarlyAccessLeadInput } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { submitEarlyAccessLead } from "../lib/api";

const wedgeProof = [
  "One sermon becomes clips, recap, devotional, guide, and podcast packaging",
  "Zero member-data migration required to start",
  "Operators approve the output before anything ships",
];

const wedgeAudience = [
  "Lead pastors who want more reach from the same sermon",
  "Communications directors buried in weekly content work",
  "Church operators tired of stitching YouTube, email, social, and site updates together",
];

const wedgeOutputs = [
  {
    title: "Clip Pack",
    body: "Vertical sermon cutdowns with captions ready for shorts, reels, and story formats.",
  },
  {
    title: "Discussion Guide",
    body: "Small-group prompts and reflection questions built from the message structure.",
  },
  {
    title: "Devotional Flow",
    body: "A 3-5 day follow-on so the sermon lives past Sunday instead of disappearing.",
  },
  {
    title: "Podcast + Article",
    body: "Audio-ready framing plus a site-friendly article for archive, SEO, and replay.",
  },
];

const fields: Array<{
  key: keyof EarlyAccessLeadInput;
  label: string;
  placeholder: string;
  type: string;
}> = [
  { key: "name", label: "Name", type: "text", placeholder: "Your name" },
  { key: "churchName", label: "Church name", type: "text", placeholder: "Grace Community" },
  { key: "role", label: "Role", type: "text", placeholder: "Lead Pastor" },
  { key: "email", label: "Email", type: "email", placeholder: "you@church.org" },
  {
    key: "churchSizeRange",
    label: "Church size",
    type: "text",
    placeholder: "100-300 attendees",
  },
];

interface LandingPageProps {
  navigate: (pathname: string) => void;
}

export function LandingPage({ navigate }: LandingPageProps) {
  const [form, setForm] = useState<EarlyAccessLeadInput>({
    name: "",
    churchName: "",
    role: "",
    email: "",
    churchSizeRange: "",
    biggestPain: "",
  });
  const [submitState, setSubmitState] = useState<
    | { status: "idle" }
    | { status: "submitting" }
    | { status: "success"; source: "mock-api" | "local-fallback" }
    | { status: "error"; message: string }
  >({ status: "idle" });

  const updateField = (key: keyof EarlyAccessLeadInput, value: string) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (Object.values(form).some((value) => value.trim().length === 0)) {
      setSubmitState({
        status: "error",
        message: "Fill out all fields before joining early access.",
      });
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const result = await submitEarlyAccessLead({
        name: form.name.trim(),
        churchName: form.churchName.trim(),
        role: form.role.trim(),
        email: form.email.trim(),
        churchSizeRange: form.churchSizeRange.trim(),
        biggestPain: form.biggestPain.trim(),
      });

      setSubmitState({ status: "success", source: result.source });
      setForm({
        name: "",
        churchName: "",
        role: "",
        email: "",
        churchSizeRange: "",
        biggestPain: "",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Something went wrong while saving your interest.",
      });
    }
  };

  return (
    <div className="page-shell sermon-shell">
      <div className="page-grid" />
      <header className="hero sermon-hero">
        <nav className="topbar">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
            <div>
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Strong wedge for modern church media</p>
            </div>
          </div>
          <div className="topbar-actions">
            <AppLink className="ghost-link" href="/app" navigate={navigate}>
              Open Sermon Studio
            </AppLink>
            <AppLink className="ghost-link" href="/app/dashboard" navigate={navigate}>
              View later modules
            </AppLink>
            <a className="ghost-link" href="#early-access">
              Join early access
            </a>
          </div>
        </nav>

        <section className="sermon-hero-grid">
          <div className="sermon-copy">
            <p className="tag">Wedge: Sermon in, media engine out</p>
            <h1>Most churches do not need more software. They need the sermon multiplied.</h1>
            <p className="hero-text">
              churchOS now starts with the weekly bottleneck that actually hurts: turning one sermon
              into a full content pipeline without a media team, tool sprawl, or migration project.
            </p>
            <div className="hero-actions">
              <AppLink className="primary-button" href="/app" navigate={navigate}>
                Enter Sermon Studio
              </AppLink>
              <a className="secondary-button" href="#early-access">
                Join early access
              </a>
            </div>
            <ul className="proof-strip" aria-label="Sermon wedge proof">
              {wedgeProof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className="sermon-console">
            <div className="sermon-console-head">
              <div>
                <p className="card-label">This Week</p>
                <h2>Sermon Studio</h2>
              </div>
              <span className="card-status">6 assets generated</span>
            </div>
            <div className="sermon-upload-card">
              <p className="section-label">Input</p>
              <strong>How the Kingdom Brings Peace into Chaos</strong>
              <p>1 sermon upload becomes the whole downstream content system.</p>
            </div>
            <div className="sermon-metric-grid">
              <article className="sermon-metric-card">
                <p className="section-label">Clips</p>
                <strong>5 short-form cuts</strong>
              </article>
              <article className="sermon-metric-card">
                <p className="section-label">Discipleship</p>
                <strong>Guide + devotional</strong>
              </article>
              <article className="sermon-metric-card">
                <p className="section-label">Publishing</p>
                <strong>Article + podcast pack</strong>
              </article>
              <article className="sermon-metric-card">
                <p className="section-label">Review</p>
                <strong>Approve before publish</strong>
              </article>
            </div>
          </aside>
        </section>
      </header>

      <main>
        <section className="section section-tight">
          <div className="section-heading">
            <p className="section-label">Who This Is For</p>
            <h2>The churches that feel content drag every single week.</h2>
          </div>
          <div className="audience-list sermon-sequence-grid">
            {wedgeAudience.map((item) => (
              <article className="audience-card" key={item}>
                <span className="chip">Wedge user</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="section-label">Output Surface</p>
            <h2>One sermon powers the whole week.</h2>
          </div>
          <div className="sermon-pipeline-grid">
            {wedgeOutputs.map((item) => (
              <article className="sermon-asset-card" key={item.title}>
                <p className="section-label">Generated asset</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="sermon-band">
            <div>
              <p className="section-label">Why This Wedge</p>
              <h2>Weekly pain, visible value, near-zero migration.</h2>
            </div>
            <div className="sermon-band-grid">
              <article className="status-panel warm">
                <p className="status-kicker">Visible fast</p>
                <strong>Value in the first week</strong>
                <span>The church sees outputs immediately after one sermon upload.</span>
              </article>
              <article className="status-panel cool">
                <p className="status-kicker">Migration light</p>
                <strong>No member import required</strong>
                <span>You do not have to replace your whole system to try this wedge.</span>
              </article>
              <article className="status-panel neutral">
                <p className="status-kicker">Expansion path</p>
                <strong>Ops modules come later</strong>
                <span>Events, volunteers, and member workflows can follow after adoption.</span>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="early-access">
          <div className="section-heading">
            <p className="section-label">Early Access</p>
            <h2>Join the first churches shaping Sermon Studio.</h2>
          </div>
          <div className="signup-shell">
            <form className="detail-form" onSubmit={onSubmit}>
              {fields.map((field) => (
                <label className="field" key={field.key}>
                  <span>{field.label}</span>
                  <input
                    onChange={(event) => updateField(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    type={field.type}
                    value={form[field.key]}
                  />
                </label>
              ))}

              <label className="field field-full">
                <span>Biggest weekly sermon-content bottleneck</span>
                <textarea
                  onChange={(event) => updateField("biggestPain", event.target.value)}
                  placeholder="What takes too long after the sermon is preached?"
                  rows={4}
                  value={form.biggestPain}
                />
              </label>

              <div className="form-actions">
                <button className="primary-button" disabled={submitState.status === "submitting"} type="submit">
                  {submitState.status === "submitting" ? "Submitting..." : "Join early access"}
                </button>
                <p>We are prioritizing churches where sermon production is a weekly bottleneck.</p>
              </div>

              {submitState.status === "success" ? (
                <p className="signup-note" role="status">
                  Saved. Source: {submitState.source === "mock-api" ? "mock API" : "local fallback"}.
                </p>
              ) : null}

              {submitState.status === "error" ? (
                <p className="form-error" role="alert">
                  {submitState.message}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

