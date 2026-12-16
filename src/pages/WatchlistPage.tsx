import { useState } from "react";
import { TICKERS, tickers as tickerCatalog, WatchlistFolder, fmtCurrency } from "../data/mockData";
import { NavActions } from "../App";

interface Props {
  watchlists: WatchlistFolder[];
  nav: NavActions;
}

export default function WatchlistPage({ watchlists, nav }: Props) {
  const [folders, setFolders] = useState<WatchlistFolder[]>(watchlists);
  const [activeFolder, setActiveFolder] = useState<string>(watchlists[0]?.id ?? "");
  const [newFolderName, setNewFolderName] = useState("");
  const [showAddFolder, setShowAddFolder] = useState(false);
  const [showAddTicker, setShowAddTicker] = useState(false);
  const [tickerSearch, setTickerSearch] = useState("");
  
  const folder = folders.find((f) => f.id === activeFolder);

  const addFolder = () => {
    if (!newFolderName.trim()) return;
    const nf: WatchlistFolder = { id: `w${Date.now()}`, name: newFolderName.trim(), tickers: [] };
    const updated = [...folders, nf];
    setFolders(updated);
    nav.updateWatchlists(updated);
    setActiveFolder(nf.id);
    setNewFolderName("");
    setShowAddFolder(false);
  };

  const removeTicker = (tickerId: string) => {
    const updated = folders.map((f) => f.id === activeFolder ? { ...f, tickers: f.tickers.filter((t) => t !== tickerId) } : f);
    setFolders(updated);
    nav.updateWatchlists(updated);
  };

  const addTicker = (tickerId: string) => {
    const updated = folders.map((f) => f.id === activeFolder && !f.tickers.includes(tickerId) ? { ...f, tickers: [...f.tickers, tickerId] } : f);
    setFolders(updated);
    nav.updateWatchlists(updated);
    setShowAddTicker(false);
    setTickerSearch("");
  };

  const searchResults = TICKERS.filter((t) =>
    !folder?.tickers.includes(t.id) &&
    (t.symbol.toLowerCase().includes(tickerSearch.toLowerCase()) || t.name.toLowerCase().includes(tickerSearch.toLowerCase()))
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 flex items-center justify-between">
        <h1 className="font-display font-700 text-bright text-lg tracking-widest">WATCHLIST</h1>
        <button
          onClick={() => setShowAddFolder(true)}
          className="flex items-center gap-2 font-mono text-[10px] text-brand hover:text-brand/80 tracking-widest cursor-pointer border border-brand/30 hover:border-brand/60 px-3 py-1.5 transition-colors"
        >
          + NEW LIST
        </button>
      </div>

      {/* Add folder bar */}
      {showAddFolder && (
        <div className="px-5 py-3 border-b border-edge bg-panel-alt flex gap-2">
          <input
            autoFocus
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addFolder()}
            placeholder="List name..."
            className="flex-1 bg-panel border border-edge px-3 py-2 text-sm text-bright focus:outline-none focus:border-brand font-mono"
          />
          <button onClick={addFolder} className="bg-brand/10 border border-brand/50 text-brand font-display font-600 text-xs px-4 tracking-widest cursor-pointer hover:bg-brand/20 transition-colors">
            CREATE
          </button>
          <button onClick={() => setShowAddFolder(false)} className="text-muted hover:text-text cursor-pointer px-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Folder sidebar */}
        <div className="w-48 lg:w-56 flex-shrink-0 border-r border-edge flex flex-col overflow-y-auto">
          <div className="px-3 py-2 border-b border-edge">
            <p className="font-mono text-[9px] text-dim tracking-widest">LISTS</p>
          </div>
          {folders.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFolder(f.id)}
              className={`scan-row w-full flex items-center gap-3 px-4 py-3 border-b border-edge cursor-pointer text-left transition-all ${
                activeFolder === f.id
                  ? "bg-brand/5 border-l-2 border-l-brand text-brand"
                  : "text-muted hover:text-text border-l-2 border-l-transparent"
              }`}
            >
              <div className="flex-1 min-w-0">
                <p className="font-display font-600 text-xs tracking-widest truncate">{f.name.toUpperCase()}</p>
                <p className="font-mono text-[9px] text-dim mt-0.5">{f.tickers.length} ASSETS</p>
              </div>
              {activeFolder === f.id && <div className="w-1 h-1 rounded-full bg-brand" />}
            </button>
          ))}
        </div>

        {/* Ticker list */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {folder ? (
            <>
              <div className="px-5 py-3 border-b border-edge flex items-center justify-between flex-shrink-0">
                <div>
                  <p className="font-display font-600 text-bright tracking-widest text-sm">{folder.name.toUpperCase()}</p>
                  <p className="font-mono text-[9px] text-dim mt-0.5">{folder.tickers.length} TRACKED ASSETS</p>
                </div>
                <button
                  onClick={() => setShowAddTicker(true)}
                  className="font-mono text-[10px] text-brand border border-brand/30 hover:border-brand/60 px-3 py-1.5 tracking-widest cursor-pointer transition-colors"
                >
                  + ADD TICKER
                </button>
              </div>

              {/* Add ticker search */}
              {showAddTicker && (
                <div className="border-b border-edge bg-panel-alt flex-shrink-0">
                  <div className="px-4 py-2.5 relative">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="absolute left-7 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none">
                      <circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" strokeLinecap="round" />
                    </svg>
                    <input
                      autoFocus
                      type="text"
                      value={tickerSearch}
                      onChange={(e) => setTickerSearch(e.target.value)}
                      placeholder="Search to add..."
                      className="w-full bg-panel border border-edge pl-8 pr-3 py-2 text-sm text-bright focus:outline-none focus:border-brand font-mono"
                    />
                  </div>
                  <div className="max-h-40 overflow-y-auto">
                    {searchResults.slice(0, 6).map((t) => {
                      const isUp = t.change >= 0;
                      return (
                        <button
                          key={t.id}
                          onClick={() => addTicker(t.id)}
                          className="scan-row w-full flex items-center gap-3 px-5 py-2.5 hover:bg-panel cursor-pointer text-left border-t border-edge"
                        >
                          <span className="font-display font-600 text-xs text-bright tracking-wide w-14 flex-shrink-0">{t.symbol}</span>
                          <span className="font-mono text-xs text-muted flex-1 truncate">{t.name}</span>
                          <span className={`font-mono text-xs ${isUp ? "text-bull" : "text-bear"}`}>{isUp ? "+" : ""}{t.changePct.toFixed(2)}%</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Table header */}
              <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-2 border-b border-edge bg-panel-alt/30 flex-shrink-0">
                <div className="w-9" />
                <p className="font-mono text-[9px] text-dim tracking-widest">ASSET</p>
                <p className="font-mono text-[9px] text-dim tracking-widest text-right">PRICE</p>
                <p className="font-mono text-[9px] text-dim tracking-widest text-right min-w-[70px]">CHANGE</p>
                <div className="w-6" />
              </div>

              <div className="flex-1 overflow-y-auto bg-panel">
                {folder.tickers.length === 0 ? (
                  <div className="py-20 text-center space-y-3">
                    <p className="font-mono text-sm text-dim tracking-widest">NO ASSETS IN THIS LIST</p>
                    <button onClick={() => setShowAddTicker(true)} className="font-mono text-[10px] text-brand tracking-widest cursor-pointer hover:text-brand/80">
                      → ADD YOUR FIRST TICKER
                    </button>
                  </div>
                ) : (
                  folder.tickers.map((tickerId) => {
                    const t = TICKERS.find((tk) => tk.id === tickerId);
                    if (!t) {
                      const catalogTicker = tickerCatalog.find((tk) => tk.symbol.toLowerCase() === tickerId);
                      if (!catalogTicker) return null;
                      return (
                        <div key={tickerId} className="scan-row grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-5 py-3.5 border-b border-edge last:border-0 hover:bg-panel-alt transition-colors">
                          <button
                            onClick={() => nav.goToTickerDetail(tickerId)}
                            className="w-9 h-9 bg-panel-alt border border-edge flex items-center justify-center text-[9px] font-display font-700 text-muted cursor-pointer hover:border-brand/30 transition-colors flex-shrink-0"
                          >
                            {catalogTicker.symbol.slice(0, 4)}
                          </button>
                          <button onClick={() => nav.goToTickerDetail(tickerId)} className="text-left cursor-pointer min-w-0">
                            <p className="font-display font-600 text-sm text-bright tracking-wide">{catalogTicker.symbol}</p>
                            <p className="font-mono text-xs text-muted truncate">{catalogTicker.name}</p>
                          </button>
                          <p className="font-mono text-sm text-dim text-right">—</p>
                          <p className="font-mono text-sm text-dim text-right min-w-[70px]">—</p>
                          <button onClick={() => removeTicker(tickerId)} aria-label={`Remove ${catalogTicker.symbol} from watchlist`} className="text-dim hover:text-bear transition-colors cursor-pointer w-6 flex items-center justify-center">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5">
                              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                            </svg>
                          </button>
                        </div>
                      );
                    }
                    const isUp = t.change >= 0;
                    return (
                      <div key={tickerId} className="scan-row grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-5 py-3.5 border-b border-edge last:border-0 hover:bg-panel-alt transition-colors">
                        <button
                          onClick={() => nav.goToTickerDetail(tickerId)}
                          className="w-9 h-9 bg-panel-alt border border-edge flex items-center justify-center text-[9px] font-display font-700 text-muted cursor-pointer hover:border-brand/30 transition-colors flex-shrink-0"
                        >
                          {t.symbol.slice(0, 4)}
                        </button>
                        <button onClick={() => nav.goToTickerDetail(tickerId)} className="text-left cursor-pointer min-w-0">
                          <p className="font-display font-600 text-sm text-bright tracking-wide">{t.symbol}</p>
                          <p className="font-mono text-xs text-muted truncate">{t.name}</p>
                        </button>
                        <p className="font-mono text-sm text-bright text-right">{fmtCurrency(t.price)}</p>
                        <div className={`text-right min-w-[70px] ${isUp ? "text-bull" : "text-bear"}`}>
                          <p className="font-mono text-sm font-600">{isUp ? "+" : ""}{t.changePct.toFixed(2)}%</p>
                          <p className="font-mono text-[11px] opacity-70">{isUp ? "+" : ""}{fmtCurrency(t.change)}</p>
                        </div>
                        <button onClick={() => removeTicker(tickerId)} className="text-dim hover:text-bear transition-colors cursor-pointer w-6 flex items-center justify-center">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5">
                            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                          </svg>
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p className="font-mono text-sm text-dim tracking-widest">SELECT A LIST</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
