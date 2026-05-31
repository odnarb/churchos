import { useState } from "react";
import { useNavigate } from "react-router";
import { Church } from "lucide-react";
import { signIn } from "../auth";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("reese@gracecommunity.church");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      signIn();
      navigate("/", { replace: true });
    }, 350);
  }

  return (
    <div className="min-h-screen bg-[#F7F9FB] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#4A90E2] text-white flex items-center justify-center mb-3">
            <Church className="w-6 h-6" />
          </div>
          <h1>Welcome back</h1>
          <p className="mt-1 text-sm text-[#4B5563]">Sign in to ChurchOS</p>
        </div>

        <form onSubmit={onSubmit} className="bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-4">
          <div>
            <label className="text-sm text-[#4B5563]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F7F9FB] border border-[#E5E7EB] outline-none focus:bg-white focus:border-[#4A90E2]"
            />
          </div>
          <div>
            <div className="flex justify-between items-baseline">
              <label className="text-sm text-[#4B5563]">Password</label>
              <button type="button" className="text-xs text-[#4A90E2] hover:underline">Forgot?</button>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full px-3 py-2 rounded-lg bg-[#F7F9FB] border border-[#E5E7EB] outline-none focus:bg-white focus:border-[#4A90E2]"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full px-3 py-2.5 rounded-lg bg-[#4A90E2] text-white hover:bg-[#3A7BC8] disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>

          <div className="text-center text-xs text-[#9CA3AF] pt-2">
            Demo only — any password works.
          </div>
        </form>

        <p className="text-center text-sm text-[#4B5563] mt-6">
          New church?{" "}
          <button className="text-[#4A90E2] hover:underline">Request access</button>
        </p>
      </div>
    </div>
  );
}
