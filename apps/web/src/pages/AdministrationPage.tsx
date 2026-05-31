import { AppLink } from "../components/AppLink";
import { OperatorHeader } from "../components/OperatorHeader";
import type { OperatorSession } from "../lib/session";

interface AdministrationPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

const sections = [
  ["Marketplace", "Browse future plugins that extend ChurchOS.", "/app/administration/marketplace"],
  ["Team & roles", "Manage staff, ministry leaders, and access.", "#"],
  ["Visibility & permissions", "Pastoral, leadership, team, public defaults.", "#"],
  ["Notification rules", "What pages people and what stays in-app.", "#"],
  ["Workspace settings", "Church profile, time zone, and branding.", "#"],
];

/** Administration shell for settings areas that are not Phase 2 backend-backed yet. */
export function AdministrationPage({ navigate, onSignOut, session }: AdministrationPageProps) {
  return (
    <div className="app-shell">
      <OperatorHeader
        caption="Administration"
        eyebrow="Administration"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        <section className="detail-hero">
          <div className="detail-heading">
            <p className="section-label">Administration</p>
            <h1 className="app-title">Configuration stays out of ministry flow.</h1>
            <p className="hero-text">Settings live here so Dashboard, People, Care, and Serving can stay focused on follow-through.</p>
          </div>
        </section>
        <section className="card-grid">
          {sections.map(([title, description, href]) => (
            href === "#" ? (
              <article className="surface-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="status-pill neutral">Planned</span>
              </article>
            ) : (
              <AppLink className="surface-card" href={href} key={title} navigate={navigate}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="status-pill warm">Coming soon</span>
              </AppLink>
            )
          ))}
        </section>
      </main>
    </div>
  );
}
