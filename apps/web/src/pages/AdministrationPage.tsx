import { AppLink } from "../components/AppLink";
import { OperatorHeader } from "../components/OperatorHeader";
import type { OperatorSession } from "../lib/session";
import { FiBell, FiCreditCard, FiLock, FiSettings, FiShoppingBag, FiUsers } from "react-icons/fi";

interface AdministrationPageProps {
  navigate: (pathname: string) => void;
  onSignOut: () => void;
  session: OperatorSession;
}

const sections = [
  { icon: FiShoppingBag, title: "Marketplace", description: "Browse future plugins that extend ChurchOS.", href: "/app/administration/marketplace" },
  { icon: FiUsers, title: "Team & roles", description: "Manage staff, ministry leaders, and access.", href: "#" },
  { icon: FiLock, title: "Visibility & permissions", description: "Pastoral, leadership, team, public defaults.", href: "#" },
  { icon: FiBell, title: "Notification rules", description: "What pages people and what stays in-app.", href: "#" },
  { icon: FiCreditCard, title: "Billing", description: "Plan, invoices, and payment method.", href: "#" },
  { icon: FiSettings, title: "Workspace settings", description: "Church profile, time zone, and branding.", href: "#" },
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
          {sections.map(({ description, href, icon: Icon, title }) => (
            href === "#" ? (
              <article className="surface-card" key={title}>
                <span className="surface-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="status-pill neutral">Planned</span>
              </article>
            ) : (
              <AppLink className="surface-card" href={href} key={title} navigate={navigate}>
                <span className="surface-icon"><Icon aria-hidden="true" /></span>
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
