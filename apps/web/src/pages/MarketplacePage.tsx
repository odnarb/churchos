import { AppLink } from "../components/AppLink";
import { OperatorHeader } from "../components/OperatorHeader";
import type { OperatorSession } from "../lib/session";
import { FiPackage, FiShoppingBag } from "react-icons/fi";

interface MarketplacePageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

const plannedPlugins = [
  "Sermon Content Pipeline",
  "Safeguarding",
  "Child Check-in",
  "Online Giving",
  "Group Messaging",
  "Pastoral CRM",
];

/** Marketplace placeholder intentionally scoped as future-phase planning. */
export function MarketplacePage({ navigate, onSignOut, session }: MarketplacePageProps) {
  return (
    <div className="app-shell">
      <OperatorHeader
        caption="Marketplace planning"
        eyebrow="Marketplace"
        navigate={navigate}
        onSignOut={onSignOut}
        session={session}
      />
      <main className="app-layout">
        <AppLink className="inline-link" href="/app/administration" navigate={navigate}>
          Back to administration
        </AppLink>
        <section className="detail-hero centered">
          <div className="detail-heading">
            <p className="section-label">Marketplace</p>
            <h1 className="app-title"><FiShoppingBag aria-hidden="true" /> Coming soon</h1>
            <p className="hero-text">ChurchOS grows through plugins, not core bloat. This stays as a future-phase surface while the core product is validated.</p>
          </div>
        </section>
        <section className="card-grid">
          {plannedPlugins.map((plugin) => (
            <article className="surface-card" key={plugin}>
              <span className="surface-icon"><FiPackage aria-hidden="true" /></span>
              <h3>{plugin}</h3>
              <p>Planned plugin surface.</p>
              <span className="status-pill neutral">Soon</span>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
