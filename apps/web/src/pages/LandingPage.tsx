import { useState, type FormEvent } from "react";

import type { EarlyAccessLeadInput } from "../../../../packages/shared/src/domain.js";

import { AppLink } from "../components/AppLink";
import { submitEarlyAccessLead } from "../lib/api";

const audience = [
  "Church admins",
  "Executive pastors",
  "Operations pastors",
  "Lead pastors at smaller churches",
];

const pains = [
  "Staffing gaps discovered too late",
  "Follow-up items that vanish after Sunday",
  "Too many updates trapped in text threads",
  "No shared view of who owns what this week",
];

const pillars = [
  {
    title: "One Weekly Command Center",
    body: "See events, assignments, and follow-up in one church workspace.",
  },
  {
    title: "Fewer Dropped Handoffs",
    body: "Make ownership visible so tasks do not disappear between staff and ministry leaders.",
  },
  {
    title: "Clear Serving Coordination",
    body: "Track who is serving, what is still unfilled, and where the gaps are before they become last-minute problems.",
  },
];

const proof = [
  "Shared calendar, serving plans, and follow-up in one view",
  "Built for weekly ministry operations, not generic church software bloat",
  "Web-first for operators now, mobile quick actions later",
];

const objections = [
  {
    prompt: "We already use texting and spreadsheets.",
    answer:
      "That is the point. churchOS is for churches that already have tools, but no shared operating system.",
  },
  {
    prompt: "We do not need a massive platform.",
    answer:
      "Neither do we. The first version is intentionally narrow and focused on weekly coordination.",
  },
  {
    prompt: "Our church is not very technical.",
    answer:
      "The product is designed to feel calm and legible for staff who are already overloaded.",
  },
];

const fields: Array<{
  key: keyof EarlyAccessLeadInput;
  label: string;
  type: string;
  placeholder: string;
}> = [
  { key: "name", label: "Name", type: "text", placeholder: "Your name" },
  {
    key: "churchName",
    label: "Church Name",
    type: "text",
    placeholder: "Grace Community Church",
  },
  { key: "role", label: "Role", type: "text", placeholder: "Executive Pastor" },
  { key: "email", label: "Email", type: "email", placeholder: "you@church.org" },
  {
    key: "churchSizeRange",
    label: "Church Size Range",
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

    const values = Object.values(form).map((value) => value.trim());
    const hasEmptyField = values.some((value) => value.length === 0);

    if (hasEmptyField) {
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

      setSubmitState({
        status: "success",
        source: result.source,
      });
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
    <div className="page-shell">
      <div className="page-grid" />
      <header className="hero">
        <nav className="topbar">
          <div className="brand-block">
            <span className="brand-mark">
              <img alt="" src="/churchOS-logo.png" />
            </span>
            <div>
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Weekly church operations, clarified.</p>
            </div>
          </div>
          <div className="topbar-actions">
            <AppLink className="ghost-link" href="/app" navigate={navigate}>
              Open operator workspace
            </AppLink>
            <AppLink className="ghost-link" href="/app" navigate={navigate}>
              Preview the operator dashboard
            </AppLink>
            <a className="ghost-link" href="#early-access">
              Join early access
            </a>
          </div>
        </nav>

        <section className="hero-panel">
          <div className="hero-copy">
            <p className="tag">Web-first operations portal for church staff and ministry leaders</p>
            <h1>Run your church week without the scramble.</h1>
            <p className="hero-text">
              Replace scattered texts, spreadsheets, and last-minute confusion with a calm
              system for scheduling, serving coordination, and follow-up.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#early-access">
                Join the early access list
              </a>
              <a className="secondary-button" href="#discovery">
                Book a short discovery call
              </a>
            </div>

            <ul className="proof-strip" aria-label="Core benefits">
              {proof.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className="hero-card" aria-label="Weekly command center preview">
            <div className="card-header">
              <div>
                <p className="card-label">This Week</p>
                <h2>Command Center</h2>
              </div>
              <span className="card-status">3 gaps need attention</span>
            </div>

            <div className="card-stack">
              <section className="status-panel warm">
                <p className="status-kicker">Serving coverage</p>
                <strong>Sunday 9 AM</strong>
                <span>Hospitality still needs 2 volunteers</span>
              </section>
              <section className="status-panel cool">
                <p className="status-kicker">Follow-up queue</p>
                <strong>6 open tasks</strong>
                <span>2 care notes and 4 ministry follow-ups due by Tuesday</span>
              </section>
              <section className="status-panel neutral">
                <p className="status-kicker">Recent update</p>
                <strong>Youth night moved to Room B</strong>
                <span>Calendar, event notes, and serving roles updated together</span>
              </section>
            </div>
          </aside>
        </section>
      </header>

      <main>
        <section className="section section-tight">
          <div className="section-heading">
            <p className="section-label">Built For</p>
            <h2>The people who feel weekly church chaos first.</h2>
          </div>
          <div className="audience-list">
            {audience.map((item) => (
              <article className="audience-card" key={item}>
                <span className="chip">Primary audience</span>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section problem-band">
          <div className="section-heading">
            <p className="section-label">The Real Pain</p>
            <h2>The problem is not “we need another website.”</h2>
            <p>
              The problem is operational drift: unclear ownership, missed follow-up, staffing
              gaps, and too many updates trapped in the wrong place.
            </p>
          </div>

          <div className="pain-grid">
            {pains.map((item, index) => (
              <article className="pain-card" key={item}>
                <span className="pain-index">0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="section-label">Value Pillars</p>
            <h2>A narrower promise, delivered well.</h2>
          </div>

          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article className="pillar-card" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section dual-panel" id="discovery">
          <article className="panel">
            <p className="section-label">What You Get First</p>
            <h2>One weekly operating loop.</h2>
            <ul className="detail-list">
              <li>Shared calendar for events and ministry coordination</li>
              <li>Serving plans with visible gaps and assignment status</li>
              <li>Follow-up tracking so Sunday does not dissolve into Monday confusion</li>
            </ul>
          </article>

          <article className="panel panel-contrast">
            <p className="section-label">What We Are Not Building First</p>
            <h2>No platform bloat.</h2>
            <ul className="detail-list">
              <li>No accounting suite</li>
              <li>No giving or banking complexity</li>
              <li>No generic social feed for the whole congregation</li>
              <li>No “church everything” trap</li>
            </ul>
          </article>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="section-label">Objections</p>
            <h2>The common pushback, answered plainly.</h2>
          </div>

          <div className="objection-list">
            {objections.map((item) => (
              <article className="objection-card" key={item.prompt}>
                <h3>{item.prompt}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section early-access" id="early-access">
          <div className="section-heading">
            <p className="section-label">Early Access</p>
            <h2>Join the first churches helping shape the wedge.</h2>
            <p>
              The first release is intentionally narrow. If your church feels the weekly
              coordination pain, this is the right stage to get involved.
            </p>
          </div>

          <div className="signup-shell">
            <form className="signup-form" onSubmit={onSubmit}>
              {fields.map((field) => (
                <label className="field" key={field.label}>
                  <span>{field.label}</span>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key]}
                    onChange={(event) => updateField(field.key, event.target.value)}
                  />
                </label>
              ))}

              <label className="field field-full">
                <span>Biggest weekly coordination pain</span>
                <textarea
                  placeholder="What falls through the cracks most often?"
                  rows={5}
                  value={form.biggestPain}
                  onChange={(event) => updateField("biggestPain", event.target.value)}
                />
              </label>

              <div className="form-actions">
                <button className="primary-button" type="submit">
                  {submitState.status === "submitting"
                    ? "Saving your spot..."
                    : "Join the early access list"}
                </button>
                <p>
                  {submitState.status === "success" &&
                    `Saved successfully via ${
                      submitState.source === "mock-api" ? "mock API" : "local fallback"
                    }.`}
                  {submitState.status === "error" && submitState.message}
                  {submitState.status === "idle" &&
                    "This saves to the mock API when it is running and falls back locally when it is not."}
                </p>
              </div>
            </form>

            <aside className="signup-note">
              <h3>What happens after you join?</h3>
              <ul className="detail-list">
                <li>A short discovery conversation to understand your weekly workflow</li>
                <li>Early access to the first landing page and product walkthroughs</li>
                <li>A chance to shape what makes the first version useful</li>
              </ul>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}
