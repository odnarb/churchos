import { useState } from "react";

import { AppLink } from "../components/AppLink";
import { demoOperatorAccounts, isDemoOperatorLogin, roleLabel } from "../lib/session";

interface SignInPageProps {
  navigate: (pathname: string) => void;
  onSignIn: (email: string, redirectPath: string) => void;
  redirectPath: string;
}

export function SignInPage({ navigate, onSignIn, redirectPath }: SignInPageProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState("");

  const disabled = email.trim().length === 0 || password.trim().length === 0;
  const isRouteGuard = redirectPath !== "/app";

  return (
    <div className="signin-shell">
      <div className="page-grid" />
      <main className="signin-layout">
        <section className="signin-panel">
          <div className="brand-block">
            <span className="brand-mark">CO</span>
            <div>
              <p className="eyebrow">churchOS</p>
              <p className="brand-caption">Sign in to the operator portal</p>
            </div>
          </div>

          <div className="signin-copy">
            <h1>Church operations, without the scramble.</h1>
            <p className="hero-text">
              {isRouteGuard
                ? "Sign in to continue to the requested operator workspace. This is still a prototype session flow, but the route gate is now real."
                : "This is the staff-side sign-in surface. For now it creates a local operator session and carries you into the dashboard demo."}
            </p>
          </div>

          <form
            className="signin-form"
            onSubmit={(event) => {
              event.preventDefault();

              if (disabled) {
                return;
              }

              if (!isDemoOperatorLogin(email, password)) {
                setError("Use one of the seeded demo operator accounts shown below.");
                return;
              }

              setError(null);
              onSignIn(email, redirectPath);
            }}
          >
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                placeholder="you@church.org"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError(null);
                }}
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError(null);
                }}
              />
            </label>

            <aside className="signup-note">
              <h3>Seeded operator accounts</h3>
              <div className="account-list">
                {demoOperatorAccounts.map((account) => (
                  <article className="account-card" key={account.email}>
                    <div className="task-card-head">
                      <div>
                        <strong>{account.displayName}</strong>
                        <p>{account.email}</p>
                      </div>
                      <span className="status-pill neutral">{roleLabel(account.role)}</span>
                    </div>
                    <p>{account.label}</p>
                    <p>
                      Password: <strong>{account.password}</strong>
                    </p>
                    <button
                      className="secondary-button"
                      onClick={() => {
                        setEmail(account.email);
                        setPassword(account.password);
                        setError(null);
                      }}
                      type="button"
                    >
                      {`Fill ${account.label.toLowerCase()}`}
                    </button>
                  </article>
                ))}
              </div>
            </aside>

            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}

            <div className="signin-actions">
              <button
                className="primary-button"
                disabled={disabled}
                type="submit"
              >
                {isRouteGuard ? "Continue to workspace" : "Continue to dashboard demo"}
              </button>
              <AppLink className="secondary-button" href="/" navigate={navigate}>
                Back to landing page
              </AppLink>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
