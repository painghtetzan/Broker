import { useState } from "react";
import { tickers, MarketStatus, AssetType, fmtCurrency, fmtNumber, WatchlistFolder } from "../data/mockData";
import { NavActions } from "../App";
import { PriceController } from "@/controllers/priceController";
import { PriceUpdate } from "@/Types/type";

interface Props {
  nav: NavActions;
  watchlists: WatchlistFolder[];
}

const STATUS_CONFIG: Record<MarketStatus, { label: string; cls: string }> = {
  regular: { label: "REGULAR", cls: "text-bull border-bull/0 bg-bull/5" },
  "pre-market": { label: "PRE-MKT", cls: "text-amber border-amber/30 bg-amber/5" },
  "after-hours": { label: "AFTER-HRS", cls: "text-orange-400 border-orange-400/30 bg-orange-400/5" },
  overnight: { label: "OVERNIGHT", cls: "text-violet border-violet/30 bg-violet/5" },
  "24hr": { label: "24HR", cls: "text-brand border-brand/30 bg-brand/5" },
};

function MktStatusBadge({ status }: { status: MarketStatus }) {
  const { label, cls } = STATUS_CONFIG[status];
  return (
    <span className={`font-mono text-[9px] px-1.5 py-0.5 border font-600 tracking-widest ${cls}`}>{label}</span>
  );
}



function TickerRow({ ticker, onClick }: { ticker: PriceUpdate; onClick: () => void }) {
  const isUp = ticker.change >= 0;
  const name = tickers.find((x) => x.symbol === ticker.ticker)?.name ?? "";

  return (
    <button
      onClick={onClick}
      className="scan-row w-full grid grid-cols-[auto_1fr_auto_auto_auto_auto] lg:grid-cols-[auto_1fr_auto_auto_auto_auto_auto_auto] items-center gap-4 px-5 py-3 border-b border-edge last:border-0 hover:bg-panel-alt cursor-pointer text-left transition-colors group"
    >
      {/* Symbol */}
      <div className="w-10 h-10 bg-panel-alt border border-edge flex items-center justify-center text-[9px] font-display font-700 text-muted tracking-wide flex-shrink-0 group-hover:border-brand/30 transition-colors">
        {ticker.ticker}
      </div>

      {/* Name */}
      <div>
        <p className="font-display font-600 text-sm text-bright tracking-wide">{ticker.ticker}</p>
        <p className="text-xs text-muted truncate max-w-[140px] lg:max-w-none">{name}</p>
      </div>

      {/* Market status - desktop only */}
      {/* <div className="hidden lg:block">
        {ticker.type === "stock" ? (
          <MktStatusBadge status={ticker.marketStatus} />
        ) : (
          <MktStatusBadge status="24hr" />
        )}prices
      </div> */}

      {/* Price */}
      <div className="text-right">
        <p className="font-mono text-sm font-00 text-bright">{fmtCurrency(ticker.price)}</p>
      </div>

      {/* Change */}
      <div className="text-right min-w-[70px]">
        <p className={`font-mono text-sm font-600 ${isUp ? "text-bull" : "text-bear"}`}>
          {isUp ? "+" : ""}{ticker.changePct}%
        </p>
        <p className={`font-mono text-[11px] ${isUp ? "text-bull/60" : "text-bear/60"}`}>
          {isUp ? "+" : ""}{fmtCurrency(ticker.change)}
        </p>
      </div>

      {/* Market Cap - desktop */}
      <div className="hidden lg:block text-right min-w-[80px]">
        <p className="font-mono text-xs text-text">
          {ticker.marketCap != null ? fmtNumber(ticker.marketCap, true) : "—"}
        </p>
        <p className="font-mono text-[10px] text-dim">Mkt Cap</p>
      </div>

      {/* Volume - desktop */}
      <div className="hidden lg:block text-right min-w-[80px]">
        <p className="font-mono text-xs text-text">
  {ticker.volume != null ? fmtNumber(ticker.volume, true) : "unknown"}
</p>
        <p className="font-mono text-[10px] text-dim">Volume</p>
      </div>

      {/* Indicator bar */}
      <div className={`w-1 h-8 flex-shrink-0 ${isUp ? "bg-bull shadow-[0_0_8px_rgba(0,255,157,0.5)]" : "bg-bear shadow-[0_0_8px_rgba(255,40,85,0.4)]"}`} />
    </button>
  );
}

function FakeTickerRow({ticker}:{ticker:string}) {

  return (
    <button
      
      className="scan-row w-full grid grid-cols-[auto_1fr_auto_auto_auto_auto] lg:grid-cols-[auto_1fr_auto_auto_auto_auto_auto_auto] items-center gap-4 px-5 py-3 border-b border-edge last:border-0 hover:bg-panel-alt cursor-pointer text-left transition-colors group"
    >
      {/* Symbol */}
      <div className="w-10 h-10 bg-panel-alt border border-edge flex items-center justify-center text-[9px] font-display font-700 text-muted tracking-wide flex-shrink-0 group-hover:border-brand/30 transition-colors">
        {ticker}
      </div>

      {/* Name */}
      <div>
        <p className="font-display font-600 text-sm text-bright tracking-wide">{ticker}</p>
        <p className="text-xs text-muted truncate max-w-[140px] lg:max-w-none">{tickers.find((t)=>t.symbol===ticker)?.name??""}</p>
      </div>

      {/* Market status - desktop only */}
      {/* <div className="hidden lg:block">
        {ticker.type === "stock" ? (
          <MktStatusBadge status={ticker.marketStatus} />
        ) : (
          <MktStatusBadge status="24hr" />
        )}prices
      </div> */}

      {/* Price */}
      <div className="text-right">
        <p className="font-mono text-sm font-00 text-bright">loading...</p>
      </div>

      {/* Change */}
      <div className="text-right min-w-[70px]">
        <p className={`font-mono text-sm font-600 `}>
          -
        </p>
        <p className={`font-mono text-[11px] `}>
          -
        </p>
      </div>

      {/* Market Cap - desktop */}
      <div className="hidden lg:block text-right min-w-[80px]">
        <p className="font-mono text-xs text-text">
           "—"
        </p>
        <p className="font-mono text-[10px] text-dim">Mkt Cap</p>
      </div>

      {/* Volume - desktop */}
      <div className="hidden lg:block text-right min-w-[80px]">
        <p className="font-mono text-xs text-text">
   "loading"
</p>
        <p className="font-mono text-[10px] text-dim">Volume</p>
      </div>

      {/* Indicator bar */}
      <div className={`w-1 h-8 flex-shrink-0 `} />
    </button>
  );
}

export default function MarketPage({ nav, watchlists }: Props) {
  const [assetType, setAssetType] = useState<AssetType>("stock");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<MarketStatus | "all">("all");
  const [sortBy, setSortBy] = useState<"change" | "price" | "mktcap" | "volume">("mktcap");
  const { subscribedTicker, setSubscribedTicker,watchlist, setWatchList, prices } = PriceController();

  const gainers = prices.filter((p) => p.change > 0).length;
  const losers = prices.filter((p) => p.change < 0).length;
  const searchResults = search.trim()
    ? tickers.filter((ticker) =>
        ticker.symbol.toLowerCase().includes(search.trim().toLowerCase()) ||
        ticker.name.toLowerCase().includes(search.trim().toLowerCase()),
      )
    : [];

  const addToWatchlist = (symbol: string) => {
    const tickerId = symbol.toLowerCase();
    if (watchlists.some((folder) => folder.tickers.includes(tickerId))) return;
    const [defaultFolder, ...otherFolders] = watchlists;
    if (!defaultFolder) return;
    nav.updateWatchlists([
      { ...defaultFolder, tickers: [...defaultFolder.tickers, tickerId] },
      ...otherFolders,
    ]);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="font-display font-700 text-bright text-lg tracking-widest">MARKETS</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-bull live-dot" />
              <span className="font-mono text-[10px] text-muted tracking-widest hidden lg:block">LIVE</span>
            </div>
          </div>

          {/* Stat chips */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-bull rounded-sm" />
              <span className="font-mono text-xs text-muted">{gainers} Gainers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-bear rounded-sm" />
              <span className="font-mono text-xs text-muted">{losers} Losers</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Type toggle */}
          {/* <div className="flex border border-edge">
            {(["stock", "crypto"] as AssetType[]).map((t) => (
              <button
                key={t}
                onClick={() => { setAssetType(t); setStatusFilter("all"); }}
                className={`px-4 py-1.5 text-[11px] font-display font-600 tracking-widest transition-colors cursor-pointer capitalize ${
                  assetType === t ? "bg-brand/10 text-brand border-r border-edge" : "text-muted hover:text-text"
                }`}
              >
                {t === "stock" ? "STOCKS" : "CRYPTO"}
              </button>
            ))}
          </div> */}

          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted pointer-events-none">
              <circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search symbol or name..."
              className="w-full bg-panel-alt border border-edge pl-8 pr-4 py-1.5 text-xs text-text placeholder-dim/50 focus:outline-none focus:border-brand transition-colors font-mono"
            />
            {search.trim() && (
              <div className="absolute top-full left-0 right-0 z-30 mt-1 max-h-80 overflow-y-auto border border-edge bg-panel shadow-xl">
                {searchResults.length ? searchResults.map((ticker) => {
                  const isWatching = watchlists.some((folder) => folder.tickers.includes(ticker.symbol.toLowerCase()));
                  return (
                    <div key={ticker.symbol} className="flex items-center border-b border-edge last:border-0 hover:bg-panel-alt">
                      <button
                        type="button"
                        onClick={() => nav.goToTickerDetail(ticker.symbol.toLowerCase())}
                        className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5 text-left cursor-pointer"
                      >
                        <span className="w-12 flex-shrink-0 font-display font-600 text-xs text-bright tracking-wide">{ticker.symbol}</span>
                        <span className="min-w-0 flex-1 truncate font-mono text-xs text-muted">{ticker.name} </span>
                      </button>
                      <button
                        type="button"
                        aria-label={isWatching ? `${ticker.symbol} is in a watchlist` : `Add ${ticker.symbol} to watchlist`}
                        title={isWatching ? "In watchlist" : "Add to watchlist"}
                        onClick={() => nav.goToTickerDetail(ticker.symbol)}
                        disabled={isWatching || watchlists.length === 0}
                        className={`mr-2 flex h-8 w-8 flex-shrink-0 items-center justify-center transition-colors ${
                          isWatching ? "text-amber" : "text-muted hover:text-brand"
                        } disabled:cursor-default`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
                          {isWatching ? (
                            <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3.5z" strokeLinejoin="round" />
                          ) : (
                            <>
                              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                              <circle cx="12" cy="12" r="9" />
                            </>
                          )}
                        </svg>
                      </button>
                    </div>
                  );
                }) : (
                  <p className="px-3 py-3 font-mono text-xs text-muted">No matching tickers</p>
                )}
              </div>
            )}
          </div>

          {/* Sort */}
          {/* <div className="flex border border-edge">
            {([
              { id: "mktcap", label: "MKT CAP" },
              { id: "change", label: "CHANGE" },
              { id: "volume", label: "VOLUME" },
            ] as const).map((s) => (
              <button
                key={s.id}
                onClick={() => setSortBy(s.id)}
                className={`px-3 py-1.5 text-[9px] font-display font-600 tracking-widest transition-colors cursor-pointer border-r border-edge last:border-0 ${
                  sortBy === s.id ? "text-brand bg-brand/5" : "text-dim hover:text-muted"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div> */}

          {/* Status filter (stocks) */}
          {assetType === "stock" && (
            <div className="flex gap-1.5 overflow-x-auto">
              {(["all", "regular", "pre-market", "after-hours", "overnight"] as const).map((s) => {
                const label = s === "all" ? "ALL" : STATUS_CONFIG[s as MarketStatus].label;
                return (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`flex-shrink-0 px-2.5 py-1 text-[9px] font-display font-600 tracking-widest border transition-colors cursor-pointer ${
                      statusFilter === s
                        ? "border-brand/60 text-brand bg-brand/5"
                        : "border-edge text-dim hover:text-muted"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Table header */}
      <div className="hidden lg:grid grid-cols-[auto_1fr_auto_auto_auto_auto_auto_auto] gap-4 px-5 py-2 border-b border-edge bg-panel-alt/30">
        <div className="w-10" />
        <p className="font-mono text-[9px] text tracking-widest">SYMBOL / NAME</p>
        <p className="font-mono text-[9px] text tracking-widest">SESSION</p>
        <p className="font-mono text-[9px] text tracking-widest text-right">PRICE</p>
        <p className="font-mono text-[9px] text tracking-widest text-right min-w-[70px]">CHANGE</p>
        <p className="font-mono text-[9px] text tracking-widest text-right min-w-[80px]">MKT CAP</p>
        <p className="font-mono text-[9px] text tracking-widest text-right min-w-[80px]">VOLUME</p>
        <div className="w-1" />
      </div>

      {/* Ticker list */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-panel">
          {watchlist.map((w)=>!prices.find((p)=>p.ticker===w)&&
        (
              <FakeTickerRow ticker={w} />
            )
        )}
          {prices.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-mono text-sm text-dim tracking-widest">NO RESULTS</p>
            </div>
          ) : (
            prices.map((t) => watchlist.includes(t.ticker)&&(
              <TickerRow key={t.ticker} ticker={t} onClick={() => nav.goToTickerDetail(t.ticker)} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}