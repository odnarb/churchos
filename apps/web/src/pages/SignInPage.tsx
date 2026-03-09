import { useState } from "react";

import { AppLink } from "../components/AppLink";

interface SignInPageProps {
  navigate: (pathname: string) => void;
  onSignIn: (email: string, redirectPath: string) => void;
  redirectPath: string;
}

export function SignInPage({ navigate, onSignIn, redirectPath }: SignInPageProps) {
  const [email, setEmail] = useState("");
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

              onSignIn(email, redirectPath);
            }}
          >
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                placeholder="you@church.org"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>

            <label className="field">
              <span>Password</span>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>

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
