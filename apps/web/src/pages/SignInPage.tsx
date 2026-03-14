import { useState } from "react";

import { AppLink } from "../components/AppLink";
import {
  AuthRequestError,
  AuthUnavailableError,
  demoOperatorAccounts,
  roleLabel,
} from "../lib/session";

interface SignInPageProps {
  apiStatusMessage?: string | null;
  navigate: (pathname: string) => void;
  onSignIn: (email: string, password: string, redirectPath: string) => Promise<void>;
  redirectPath: string;
}

export function SignInPage({
  apiStatusMessage = null,
  navigate,
  onSignIn,
  redirectPath,
}: SignInPageProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
                ? "Use one of the seeded operator personas below to continue into the staff workspace."
                : "Use a seeded operator persona below to preview a different staff perspective."}
            </p>
          </div>

          {apiStatusMessage ? (
            <p className="form-error" role="alert">
              {apiStatusMessage}
            </p>
          ) : null}

          <form
            className="signin-form"
            onSubmit={async (event) => {
              event.preventDefault();

              if (disabled || isSubmitting) {
                return;
              }

              try {
                setIsSubmitting(true);
                await onSignIn(email, password, redirectPath);
                setError(null);
              } catch (signInError) {
                if (signInError instanceof AuthRequestError && signInError.status === 401) {
                  setError("Use one of the seeded demo operator accounts shown below.");
                } else if (signInError instanceof AuthUnavailableError) {
                  setError("The API is unavailable. Start it and try signing in again.");
                } else {
                  setError("Sign-in failed. Make sure the API is running and try again.");
                }
              } finally {
                setIsSubmitting(false);
              }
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
                disabled={disabled || isSubmitting}
                type="submit"
              >
                {isSubmitting
                  ? "Switching..."
                  : isRouteGuard
                    ? "Switch operator"
                    : "Continue to dashboard demo"}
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
