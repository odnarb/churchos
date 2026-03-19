import { useState } from "react";

import { AppLink } from "../components/AppLink";
import {
  buildSermonStudioOutput,
  buildDestinationPreview,
  getDefaultSermonWorkflowInput,
  summarizeAssetMix,
  updateWorkflowAssetDestination,
  updateWorkflowAssetPublishStatus,
  updateWorkflowAssetReviewStatus,
} from "../lib/sermonStudioService";

interface SermonStudioPageProps {
  navigate: (pathname: string) => void;
}

const operatorNotes = [
  "No member migration required to get started",
  "One sermon becomes a weekly content engine",
  "Operators review assets before anything publishes",
];

export function SermonStudioPage({ navigate }: SermonStudioPageProps) {
  const [input, setInput] = useState(getDefaultSermonWorkflowInput);
  const [studio, setStudio] = useState(() => buildSermonStudioOutput(getDefaultSermonWorkflowInput()));
  const [selectedAssetId, setSelectedAssetId] = useState(() => studio.assets[0]?.id ?? "");
  const [reviewNote, setReviewNote] = useState("");
  const assetMix = summarizeAssetMix(studio.assets);
  const selectedAsset = studio.assets.find((asset) => asset.id === selectedAssetId) ?? studio.assets[0];
  const destinationPreview = selectedAsset ? buildDestinationPreview(selectedAsset) : null;

  const regenerate = () => {
    const nextStudio = buildSermonStudioOutput(input);
    setStudio(nextStudio);
    setSelectedAssetId(nextStudio.assets[0]?.id ?? "");
    setReviewNote("");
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
            <h1>Upload one sermon. Review the week. Publish with confidence.</h1>
            <p className="hero-text">
              churchOS starts where the weekly pain is sharpest: pastors and operators turning one
              sermon into clips, recaps, devotionals, podcast packaging, and small-group follow-up.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#sermon-workflow">
                Work the studio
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
                <p className="card-label">Live Workflow</p>
                <h2>Sermon Studio</h2>
              </div>
              <span className="card-status">{`${assetMix.scheduledCount} scheduled`}</span>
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
        <section className="section section-tight" id="sermon-workflow">
          <div className="section-heading">
            <p className="section-label">Workflow</p>
            <h2>Generate a review queue from one sermon input.</h2>
            <p>Change the sermon framing, regenerate the weekly asset pack, and approve outputs.</p>
          </div>

          <div className="detail-grid">
            <article className="detail-panel">
              <div className="panel-head">
                <div>
                  <p className="section-label">Sermon input</p>
                  <h2>Define the message and weekly goal</h2>
                </div>
              </div>
              <form className="detail-form" onSubmit={(event) => {
                event.preventDefault();
                regenerate();
              }}>
                <label className="field field-full">
                  <span>Title</span>
                  <input
                    onChange={(event) => setInput((current) => ({ ...current, title: event.target.value }))}
                    type="text"
                    value={input.title}
                  />
                </label>
                <label className="field">
                  <span>Speaker</span>
                  <input
                    onChange={(event) => setInput((current) => ({ ...current, speaker: event.target.value }))}
                    type="text"
                    value={input.speaker}
                  />
                </label>
                <label className="field">
                  <span>Scripture</span>
                  <input
                    onChange={(event) => setInput((current) => ({ ...current, scripture: event.target.value }))}
                    type="text"
                    value={input.scripture}
                  />
                </label>
                <label className="field field-full">
                  <span>Primary goal</span>
                  <select
                    onChange={(event) =>
                      setInput((current) => ({
                        ...current,
                        primaryGoal: event.target.value as typeof current.primaryGoal,
                      }))
                    }
                    value={input.primaryGoal}
                  >
                    <option value="reach">Reach</option>
                    <option value="discipleship">Discipleship</option>
                    <option value="follow-up">Follow-up</option>
                  </select>
                </label>
                <div className="form-actions">
                  <button className="primary-button" type="submit">
                    Generate asset pack
                  </button>
                  <p>The service layer rebuilds the review queue from this sermon framing.</p>
                </div>
              </form>
            </article>

            <article className="detail-panel">
              <div className="panel-head">
                <div>
                  <p className="section-label">Review queue</p>
                  <h2>Approve the outputs that fit this week</h2>
                </div>
              </div>
              <div className="activity-list">
                {studio.assets.map((asset) => (
                  <article
                    className={`activity-row sermon-review-row ${asset.id === selectedAssetId ? "sermon-review-row-active" : ""}`}
                    key={asset.id}
                  >
                    <div>
                      <h3>{asset.label}</h3>
                      <p>{asset.body}</p>
                    </div>
                    <div className="activity-row-meta">
                      <span
                        className={`status-pill ${
                          asset.publishStatus === "published"
                            ? "green"
                            : asset.publishStatus === "scheduled"
                              ? "cool"
                              : asset.reviewStatus === "approved"
                                ? "neutral"
                                : "warm"
                        }`}
                      >
                        {asset.publishStatus === "published"
                          ? "Published"
                          : asset.publishStatus === "scheduled"
                            ? "Scheduled"
                            : asset.reviewStatus === "approved"
                              ? "Approved"
                              : "Needs review"}
                      </span>
                      <small>{asset.publishDestination}</small>
                      <button
                        className="ghost-chip button-chip"
                        onClick={() => {
                          setSelectedAssetId(asset.id);
                          setReviewNote(asset.reviewNote ?? "");
                        }}
                        type="button"
                      >
                        Review
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </article>
          </div>
        </section>

        {selectedAsset ? (
          <section className="section">
            <div className="sermon-band">
              <div>
                <p className="section-label">Asset review</p>
                <h2>{selectedAsset.label}</h2>
              </div>
              <div className="detail-grid">
                <article className="detail-panel">
                  <p className="detail-copy">{selectedAsset.body}</p>
                  <label className="field field-full">
                    <span>Reviewer note</span>
                    <textarea
                      onChange={(event) => setReviewNote(event.target.value)}
                      placeholder="Why is this approved, blocked, or redirected?"
                      rows={3}
                      value={reviewNote}
                    />
                  </label>
                  <label className="field field-full">
                    <span>Destination</span>
                    <select
                      onChange={(event) =>
                        setStudio((current) => ({
                          ...current,
                          assets: updateWorkflowAssetDestination(
                            current.assets,
                            selectedAsset.id,
                            event.target.value as typeof selectedAsset.publishDestination,
                          ),
                        }))
                      }
                      value={selectedAsset.publishDestination}
                    >
                      <option value="social">Social</option>
                      <option value="youtube">YouTube</option>
                      <option value="podcast">Podcast</option>
                      <option value="website">Website</option>
                      <option value="email">Email</option>
                    </select>
                  </label>
                  <div className="form-actions">
                    <button
                      className="primary-button"
                      onClick={() =>
                        setStudio((current) => ({
                          ...current,
                          assets: updateWorkflowAssetReviewStatus(
                            current.assets,
                            selectedAsset.id,
                            "approved",
                            reviewNote,
                          ),
                        }))
                      }
                      type="button"
                    >
                      Approve asset
                    </button>
                    <button
                      className="secondary-button"
                      onClick={() =>
                        setStudio((current) => ({
                          ...current,
                          assets: updateWorkflowAssetPublishStatus(
                            current.assets,
                            selectedAsset.id,
                            "scheduled",
                            reviewNote,
                          ),
                        }))
                      }
                      type="button"
                    >
                      Schedule publish
                    </button>
                    <button
                      className="secondary-button"
                      onClick={() =>
                        setStudio((current) => ({
                          ...current,
                          assets: updateWorkflowAssetReviewStatus(
                            current.assets,
                            selectedAsset.id,
                            "needs-review",
                            reviewNote,
                          ),
                        }))
                      }
                      type="button"
                    >
                      Hold for changes
                    </button>
                    <button
                      className="ghost-chip button-chip"
                      onClick={() =>
                        setStudio((current) => ({
                          ...current,
                          assets: updateWorkflowAssetPublishStatus(
                            current.assets,
                            selectedAsset.id,
                            "published",
                            reviewNote,
                          ),
                        }))
                      }
                      type="button"
                    >
                      Mark published
                    </button>
                  </div>
                </article>
                <article className="detail-panel detail-panel-contrast">
                  <p className="section-label">Workflow signal</p>
                  <h3>
                    {selectedAsset.publishStatus === "published"
                      ? "Already published"
                      : selectedAsset.publishStatus === "scheduled"
                        ? "Queued for release"
                        : selectedAsset.reviewStatus === "approved"
                          ? "Ready to schedule"
                          : "Still needs review"}
                  </h3>
                  <p className="detail-copy">
                    {`Destination: ${selectedAsset.publishDestination}. The wedge gets stronger when operators can review each output and route it to the right channel.`}
                  </p>
                </article>
              </div>
              <div className="detail-grid">
                <article className="detail-panel">
                  <p className="section-label">Destination preview</p>
                  <h3>{destinationPreview?.heading}</h3>
                  <p className="detail-copy">{destinationPreview?.body}</p>
                </article>
                <article className="detail-panel">
                  <p className="section-label">Audit trail</p>
                  <div className="activity-list">
                    {selectedAsset.auditTrail.map((entry, index) => (
                      <article className="activity-row" key={`${entry.action}-${entry.at}-${index}`}>
                        <div>
                          <h3>{entry.action}</h3>
                          <p>{entry.note ?? "No note recorded."}</p>
                        </div>
                        <div className="activity-row-meta">
                          <span className="status-pill neutral">{entry.actor}</span>
                          <small>
                            {new Intl.DateTimeFormat("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                            }).format(new Date(entry.at))}
                          </small>
                        </div>
                      </article>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </section>
        ) : null}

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
