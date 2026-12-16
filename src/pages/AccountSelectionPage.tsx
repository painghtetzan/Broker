import { AccountType } from "../data/mockData";

interface Props {
  onSelect: (type: AccountType) => void;
  onBackToLogin: () => void;
}

export default function AccountSelectionPage({ onSelect, onBackToLogin }: Props) {
  return (
    <div className="h-full bg-surface flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-brand/30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-brand/30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-brand/30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-brand/30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand/3 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <p className="font-mono text-[10px] text-bull tracking-[0.35em] mb-3">ACCESS GRANTED</p>
          <h1 className="font-display font-700 text-3xl text-bright tracking-[0.12em]">SELECT ACCOUNT</h1>
          <p className="font-mono text-[10px] text-muted tracking-widest mt-2">CHOOSE HOW YOU WANT TO TRADE</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <button onClick={() => onSelect("real")} className="relative group cursor-pointer text-left">
            <div className="absolute inset-0 bg-brand/5 border border-brand/50 transition-all group-hover:border-brand group-hover:bg-brand/10" />
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand" />
            <div className="relative p-5 min-h-44">
              <div className="w-10 h-10 border border-brand/50 bg-brand/10 flex items-center justify-center mb-5">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <path d="M4 18V7l8-4 8 4v11M2 20h20M8 11v5m4-7v7m4-5v5" stroke="#00E5FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="font-display font-700 text-lg text-brand tracking-[0.15em] glow-brand">LIVE ACCOUNT</p>
              <p className="font-mono text-[10px] text-muted leading-relaxed mt-2">Real market data and your live portfolio</p>
            </div>
          </button>

          <button onClick={() => onSelect("demo")} className="relative group cursor-pointer text-left">
            <div className="absolute inset-0 bg-panel-alt border border-edge transition-all group-hover:border-amber/50 group-hover:bg-amber/5" />
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-amber/60" />
            <div className="relative p-5 min-h-44">
              <div className="w-10 h-10 border border-amber/40 bg-amber/5 flex items-center justify-center mb-5">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7L12 3z" stroke="#FFB800" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="font-display font-700 text-lg text-amber tracking-[0.15em]">DEMO ACCOUNT</p>
              <p className="font-mono text-[10px] text-muted leading-relaxed mt-2">Practice with simulated funds and no risk</p>
            </div>
          </button>
        </div>

        <button type="button" onClick={onBackToLogin} className="w-full mt-6 font-mono text-[10px] text-dim hover:text-muted py-2 tracking-widest transition-colors cursor-pointer">
          ← SIGN OUT
        </button>
      </div>
    </div>
  );
}
