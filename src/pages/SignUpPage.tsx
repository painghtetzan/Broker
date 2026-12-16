import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

interface Props {
  onSignUp: () => void;
  onShowLogin: () => void;
}

export default function SignUpPage({ onSignUp, onShowLogin }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [validationError, setValidationError] = useState("");
  const { register, loading, error: apiError } = useAuth();

  const handleSignUp = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setValidationError("Passwords do not match");
      return;
    }

    setValidationError("");
    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      onSignUp();
    } catch {
      // apiError is already populated by useAuth
    }
  };

  const displayError = validationError || apiError;
  const inputClass =
    "w-full bg-panel border border-edge px-4 py-3 text-sm text-text placeholder-dim/50 focus:outline-none focus:border-brand transition-colors font-mono";

  return (
    <div className="h-full bg-surface flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-brand/30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-brand/30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-brand/30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-brand/30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand/3 blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm relative z-10">
        <div className="flex flex-col items-center mb-8">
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
          <h1 className="font-display font-700 text-3xl tracking-[0.25em] text-bright glow-brand">CREATE ACCOUNT</h1>
          <p className="font-mono text-[10px] tracking-[0.25em] text-muted mt-2">JOIN THE TRADING TERMINAL</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-3">
          <div>
            <label className="block font-mono text-[10px] text-muted tracking-widest mb-2">FULL NAME</label>
            <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Alex Chen" className={inputClass} required />
          </div>
          <div>
            <label className="block font-mono text-[10px] text-muted tracking-widest mb-2">EMAIL ADDRESS</label>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="alex.chen@email.com" className={inputClass} required />
          </div>
          <div>
            <label className="block font-mono text-[10px] text-muted tracking-widest mb-2">PASSWORD</label>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" className={inputClass} required minLength={6} />
          </div>
          <div>
            <label className="block font-mono text-[10px] text-muted tracking-widest mb-2">CONFIRM PASSWORD</label>
            <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="••••••••" className={inputClass} required minLength={6} />
          </div>

          {displayError && (
            <p className="border border-bear/30 bg-bear/5 px-3 py-2 text-bear font-mono text-[10px] text-center">
              {displayError}
            </p>
          )}

          <button type="submit" disabled={loading} className="relative w-full group cursor-pointer mt-2 disabled:opacity-50">
            <div className="absolute inset-0 bg-brand/10 border border-brand/60 group-hover:bg-brand/20 transition-all" />
            <div className="relative px-5 py-3.5 font-display font-600 text-brand tracking-[0.2em] text-sm glow-brand">
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </div>
          </button>

          <div className="text-center pt-2">
            <span className="font-mono text-[10px] text-dim tracking-widest">ALREADY HAVE AN ACCOUNT? </span>
            <button type="button" onClick={onShowLogin} className="font-mono text-[10px] text-brand hover:text-bright tracking-widest cursor-pointer transition-colors">
              SIGN IN
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}