import { useState } from "react";

import { AppLink } from "../components/AppLink";

interface SignInPageProps {
  navigate: (pathname: string) => void;
}

export function SignInPage({ navigate }: SignInPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const disabled = email.trim().length === 0 || password.trim().length === 0;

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
              This is the staff-side sign-in surface. For now it is a prototype shell that leads
              into the dashboard demo.
            </p>
          </div>

          <form className="signin-form">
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
                onClick={(event) => {
                  event.preventDefault();
                  navigate("/app");
                }}
                type="button"
              >
                Continue to dashboard demo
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
