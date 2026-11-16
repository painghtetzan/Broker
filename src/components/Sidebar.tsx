import { NavState, NavActions, MainPage } from "../App";
import { User } from "../data/mockData";

interface Props {
  nav: NavState;
  actions: NavActions;
  user: User;
}

const NAV_ITEMS: { id: MainPage; label: string; icon: React.ReactNode }[] = [
  {
    id: "account",
    label: "ACCOUNT",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4.5 h-4.5">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    id: "market",
    label: "MARKETS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4.5 h-4.5">
        <path d="M3 17l4-6 4 4 4-8 4 4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 21h18" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "orders",
    label: "ORDERS",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4.5 h-4.5">
        <rect x="5" y="3" width="14" height="18" rx="1" />
        <path d="M9 8h6M9 12h6M9 16h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "watchlist",
    label: "WATCHLIST",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4.5 h-4.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "news",
    label: "NEWS FEED",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4.5 h-4.5">
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M7 8h10M7 12h10M7 16h6" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Sidebar({ nav, actions, user }: Props) {
  const activeMain = nav.mainPage;

  return (
    <aside className="w-56 h-full bg-panel flex flex-col border-r border-edge relative">
      {/* Top brand accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-60" />

      {/* Logo */}
      <div className="px-5 py-5 border-b border-edge">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 flex-shrink-0">
            <div className="absolute inset-0 bg-brand/10 border border-brand/40" />
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand" />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                <path d="M2 14l3-5 3 3 3-6 3 3" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div>
            <p className="font-display font-700 text-bright text-lg tracking-widest leading-none">APEX</p>
            <p className="text-[9px] text-muted tracking-[0.2em] font-mono leading-none mt-0.5">TRADING TERMINAL</p>
          </div>
        </div>
      </div>

      {/* Live indicator */}
      <div className="px-5 py-2 border-b border-edge flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-bull live-dot" />
        <span className="font-mono text-[10px] text-muted tracking-widest">MARKET LIVE</span>
        <span className="ml-auto font-mono text-[10px] text-dim">09:42:31</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeMain === item.id && !nav.subPage;
          return (
            <button
              key={item.id}
              onClick={() => actions.goToMain(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-display font-600 tracking-widest transition-all cursor-pointer relative group ${
                isActive ? "text-brand bg-brand/5 border-l-2 border-brand" : "text-muted hover:text-text hover:bg-panel-alt border-l-2 border-transparent"
              }`}
            >
              <span className={`transition-all ${isActive ? "text-brand" : "text-muted group-hover:text-text"}`}>
                {item.icon}
              </span>
              {item.label}
              {isActive && (
                <div className="ml-auto w-1 h-1 rounded-full bg-brand" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="border-t border-edge">
        <div className="px-4 py-3 flex items-center gap-3">
          <div className="relative w-8 h-8 flex-shrink-0">
            <div className="absolute inset-0 bg-brand/10 border border-brand/20 rounded-sm" />
            <div className="absolute inset-0 flex items-center justify-center font-display font-700 text-brand text-xs">
              {user.name.split(" ").map((n) => n[0]).join("")}
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-display font-600 text-bright tracking-wide truncate">{user.name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className={`w-1.5 h-1.5 rounded-full ${user.accountType === "demo" ? "bg-amber" : "bg-bull"}`} />
              <p className="text-[9px] font-mono text-muted tracking-widest uppercase">
                {user.accountType === "demo" ? "Demo" : "Live"}
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={actions.logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-[10px] font-display font-600 tracking-widest text-muted hover:text-bear hover:bg-bear/5 transition-all cursor-pointer border-t border-edge group"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4 group-hover:text-bear">
            <path d="M17 16l4-4-4-4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 12H9" strokeLinecap="round" />
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" strokeLinecap="round" />
          </svg>
          SIGN OUT
        </button>
      </div>
    </aside>
  );
}
