import { AppLink } from "../components/AppLink";
import { getPrimarySermonStudioOutput, summarizeAssetMix } from "../lib/sermonStudioService";

interface SermonStudioPageProps {
  navigate: (pathname: string) => void;
}

const operatorNotes = [
  "No member migration required to get started",
  "One sermon becomes a weekly content engine",
  "Operators review assets before anything publishes",
];

export function SermonStudioPage({ navigate }: SermonStudioPageProps) {
  const studio = getPrimarySermonStudioOutput();
  const assetMix = summarizeAssetMix(studio.assets);

  return (
    <div className="page-shell sermon-shell">
      <div className="page-grid" />
      <header className="hero sermon-hero">
        <nav className="topbar">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
            <div>
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Sermon Studio wedge</p>
            </div>
          </div>
          <div className="topbar-actions">
            <AppLink className="ghost-link" href="/" navigate={navigate}>
              Landing page
            </AppLink>
            <AppLink className="ghost-link" href="/app/dashboard" navigate={navigate}>
              Ops module preview
            </AppLink>
          </div>
        </nav>

        <section className="sermon-hero-grid">
          <div className="sermon-copy">
            <p className="tag">Strong Wedge: Sermon in, media system out</p>
            <h1>Upload one sermon. Leave with the whole week built.</h1>
            <p className="hero-text">
              churchOS starts where the weekly pain is sharpest: pastors and operators turning one
              sermon into clips, recaps, devotionals, podcast packaging, and small-group follow-up.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#asset-pipeline">
                Review the pipeline
              </a>
              <AppLink className="secondary-button" href="/app/dashboard" navigate={navigate}>
                See later modules
              </AppLink>
            </div>
            <ul className="proof-strip" aria-label="Sermon wedge advantages">
              {operatorNotes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <aside className="sermon-console">
            <div className="sermon-console-head">
              <div>
                <p className="card-label">Live Concept</p>
                <h2>Sermon Studio</h2>
              </div>
              <span className="card-status">Approval before publish</span>
            </div>

            <div className="sermon-upload-card">
              <p className="section-label">Current sermon</p>
              <strong>{studio.sermon.title}</strong>
              <p>{`${studio.sermon.speaker} • ${studio.sermon.scripture}`}</p>
              <span className="ghost-chip">
                Uploaded {new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(studio.sermon.uploadedAt))}
              </span>
            </div>

            <div className="sermon-metric-grid">
              {studio.heroMetrics.map((item) => (
                <article className="sermon-metric-card" key={item.label}>
                  <p className="section-label">{item.label}</p>
                  <strong>{item.value}</strong>
                </article>
              ))}
            </div>
          </aside>
        </section>
      </header>

      <main>
        <section className="section section-tight" id="asset-pipeline">
          <div className="section-heading">
            <p className="section-label">Pipeline</p>
            <h2>The wedge is a weekly content machine, not a generic dashboard.</h2>
            <p>
              Start with one sermon input and generate the assets churches actually struggle to make
              every week.
            </p>
          </div>

          <div className="sermon-pipeline-grid">
            {studio.assets.map((asset) => (
              <article className={`sermon-asset-card sermon-asset-${asset.type}`} key={asset.id}>
                <p className="section-label">{asset.type}</p>
                <h3>{asset.label}</h3>
                <p>{asset.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="sermon-band">
            <div>
              <p className="section-label">Why This Wedge Wins</p>
              <h2>Visible value, weekly pain, almost no migration.</h2>
            </div>
            <div className="sermon-band-grid">
              <article className="status-panel warm">
                <p className="status-kicker">Clip Output</p>
                <strong>{assetMix.clipCount} short-form assets</strong>
                <span>Enough to feed reels, shorts, and story cutdowns from one message.</span>
              </article>
              <article className="status-panel cool">
                <p className="status-kicker">Follow-On Content</p>
                <strong>{assetMix.followOnCount} discipleship pieces</strong>
                <span>Move the sermon into groups, devotionals, and site content immediately.</span>
              </article>
              <article className="status-panel neutral">
                <p className="status-kicker">Publishing Surface</p>
                <strong>{assetMix.publishCount} ready-to-publish packages</strong>
                <span>Operators approve the summary and podcast framing without tool switching.</span>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="section-label">Sequencing</p>
            <h2>ChurchOS grows outward after the wedge lands.</h2>
          </div>
          <div className="sermon-sequence-grid">
            {studio.automationSteps.map((step, index) => (
              <article className="audience-card" key={step}>
                <span className="chip">{`Phase ${index + 1}`}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

