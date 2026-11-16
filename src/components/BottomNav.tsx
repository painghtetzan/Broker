import { NavState, NavActions, MainPage } from "../App";

interface Props {
  nav: NavState;
  actions: NavActions;
}

const NAV_ITEMS: { id: MainPage; label: string }[] = [
  { id: "account", label: "Account" },
  { id: "market", label: "Markets" },
  { id: "orders", label: "Orders" },
  { id: "watchlist", label: "Watch" },
  { id: "news", label: "News" },
];

const ICONS: Record<MainPage, (active: boolean) => React.ReactNode> = {
  account: (active) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} className="w-5 h-5">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
    </svg>
  ),
  market: (active) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} className="w-5 h-5">
      <path d="M3 17l4-6 4 4 4-8 4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 21h18" strokeLinecap="round" />
    </svg>
  ),
  orders: (active) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} className="w-5 h-5">
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M9 8h6M9 12h6M9 16h4" strokeLinecap="round" />
    </svg>
  ),
  watchlist: (active) => (
    <svg viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinejoin="round" />
    </svg>
  ),
  news: (active) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.5} className="w-5 h-5">
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M7 8h10M7 12h10M7 16h6" strokeLinecap="round" />
    </svg>
  ),
};

export default function BottomNav({ nav, actions }: Props) {
  const activeMain = nav.mainPage;

  return (
    <div className="relative bg-panel border-t border-edge flex items-center">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      {NAV_ITEMS.map((item) => {
        const isActive = activeMain === item.id && !nav.subPage;
        return (
          <button
            key={item.id}
            onClick={() => actions.goToMain(item.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all cursor-pointer ${
              isActive ? "text-brand" : "text-muted hover:text-text"
            }`}
          >
            <span className={isActive ? "glow-brand" : ""}>{ICONS[item.id](isActive)}</span>
            <span className={`text-[9px] font-display font-600 tracking-widest ${isActive ? "text-brand" : "text-dim"}`}>
              {item.label.toUpperCase()}
            </span>
            {isActive && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-px bg-brand shadow-[0_0_8px_rgba(0,229,255,0.8)]" style={{ position: "absolute" }} />
            )}
          </button>
        );
      })}
    </div>
  );
}
