import { useState } from "react";
import { AccountType } from "../data/mockData";

interface Props {
  onLogin: (type: AccountType) => void;
}

export default function LoginPage({ onLogin }: Props) {
  const [mode, setMode] = useState<"choose" | "live">("choose");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLiveLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin("real"); }, 1200);
  };

  return (
    <div className="h-full bg-surface flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated grid corners */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-brand/30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-brand/30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-brand/30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-brand/30 pointer-events-none" />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand/3 blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative w-16 h-16 mb-5">
            <div className="absolute inset-0 bg-brand/10 border border-brand/40" />
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand" />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
                <path d="M3 17l4-6 4 4 4-8 4 4" stroke="#00E5FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 21h18" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <h1 className="font-display font-700 text-4xl tracking-[0.3em] text-bright glow-brand">APEX</h1>
          <p className="font-mono text-[10px] tracking-[0.35em] text-muted mt-1">TRADING TERMINAL v4.2</p>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-1.5 h-1.5 rounded-full bg-bull live-dot" />
            <span className="font-mono text-[10px] text-muted tracking-widest">MARKETS OPEN</span>
          </div>
        </div>

        {mode === "choose" && (
          <div className="space-y-3">
            <button
              onClick={() => setMode("live")}
              className="relative w-full group cursor-pointer"
            >
              <div className="absolute inset-0 bg-brand/10 border border-brand/50 transition-all group-hover:border-brand group-hover:bg-brand/15" />
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-brand" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-brand" />
              <div className="relative px-5 py-3.5 font-display font-600 text-brand tracking-[0.2em] text-sm glow-brand">
                LIVE ACCOUNT LOGIN
              </div>
            </button>

            <button
              onClick={() => onLogin("demo")}
              className="relative w-full group cursor-pointer"
            >
              <div className="absolute inset-0 bg-panel-alt border border-edge transition-all group-hover:border-muted" />
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-muted" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-muted" />
              <div className="relative px-5 py-3.5 font-display font-600 text-muted tracking-[0.2em] text-sm group-hover:text-text">
                ENTER DEMO MODE
              </div>
            </button>

            <div className="mt-6 border border-edge bg-panel-alt p-3">
              <p className="font-mono text-[10px] text-dim tracking-wider text-center leading-relaxed">
                DEMO // Simulated data · No real funds at risk
              </p>
            </div>
          </div>
        )}

        {mode === "live" && (
          <form onSubmit={handleLiveLogin} className="space-y-3">
            <div>
              <label className="block font-mono text-[10px] text-muted tracking-widest mb-2">EMAIL ADDRESS</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.chen@email.com"
                  className="w-full bg-panel border border-edge px-4 py-3 text-sm text-text placeholder-dim/50 focus:outline-none focus:border-brand transition-colors font-mono"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block font-mono text-[10px] text-muted tracking-widest mb-2">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-panel border border-edge px-4 py-3 text-sm text-text placeholder-dim/30 focus:outline-none focus:border-brand transition-colors font-mono"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="relative w-full group cursor-pointer mt-2 disabled:opacity-50"
            >
              <div className="absolute inset-0 bg-brand/10 border border-brand/60 group-hover:bg-brand/20 transition-all" />
              <div className="relative px-5 py-3.5 font-display font-600 text-brand tracking-[0.2em] text-sm glow-brand">
                {loading ? "AUTHENTICATING..." : "SIGN IN"}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMode("choose")}
              className="w-full font-mono text-[10px] text-dim hover:text-muted py-2 tracking-widest transition-colors cursor-pointer"
            >
              ← BACK
            </button>
          </form>
        )}

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { label: "ASSETS", value: "8,500+" },
            { label: "CRYPTO", value: "500+" },
            { label: "EXCHANGES", value: "12" },
          ].map((s) => (
            <div key={s.label} className="border border-edge bg-panel-alt p-3 text-center">
              <p className="font-display font-700 text-bright text-base">{s.value}</p>
              <p className="font-mono text-[9px] text-dim tracking-widest mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
