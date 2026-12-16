import { useState,useEffect } from "react";
import { AreaChart, Area, ResponsiveContainer, Tooltip, YAxis } from "recharts";
import { TICKERS, tickers, TICKER_HISTORY, WatchlistFolder, fmtCurrency, fmtNumber, fmtDate } from "../data/mockData";
import { NavActions } from "../App";
import { PriceController,changeWatchList } from "@/controllers/priceController";
import { PriceUpdate } from "@/Types/type";
interface Props {
  tickerId: string;
  nav: NavActions;
  watchlists: WatchlistFolder[];
}

const PERIODS = ["1W", "1M", "3M", "ALL"];

function getSlice(data: { date: string; price: number }[], period: string) {
  switch (period) {
    case "1W": return data.slice(-7);
    case "1M": return data.slice(-30);
    case "3M": return data.slice(-60);
    default: return data;
  }
}

function InfoRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-edge last:border-0">
      <p className="font-mono text-[10px] text-muted tracking-widest">{label}</p>
      <p className={`font-mono text-sm font-500 ${highlight ? "text-brand glow-brand" : "text-bright"}`}>{value}</p>
    </div>
  );
}

export default function TickerDetailPage({ tickerId, nav, watchlists }: Props) {
 
  const [period, setPeriod] = useState("3M");
  const [inWatchlist, setInWatchlist] = useState(() => watchlists.some((wl) => wl.tickers.includes(tickerId)));
  const { subscribedTicker, setSubscribedTicker, watchlist, prices } = PriceController();
  const ticker= prices.find((t) => t.ticker === tickerId.toUpperCase())
  const catalogTicker = tickers.find((t) => t.symbol.toLowerCase() === tickerId.toLowerCase());
  const historyAll = TICKER_HISTORY[tickerId] ?? [];
  const chartData = getSlice(historyAll, period);

  useEffect(()=>{
    const id = tickerId.toUpperCase()
    setSubscribedTicker(prev=>!prev.includes(id)?[...prev,id]:prev)
    
  
  },[tickerId])
  

  if (!ticker) {
    
    return (
      <div className="flex h-full flex-col">
        <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 flex items-center gap-4">
          <button onClick={nav.goBack} className="text-muted hover:text-text transition-colors cursor-pointer flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
              <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-panel-alt border border-edge flex items-center justify-center text-[9px] font-display font-700 text-muted flex-shrink-0">
              {catalogTicker.symbol.slice(0, 4)}
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-700 text-bright text-lg tracking-widest">{catalogTicker.symbol}</h1>
              <p className="text-xs text-muted truncate">{catalogTicker.name}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <p className="font-mono text-sm text-dim tracking-widest">DETAILED MARKET DATA UNAVAILABLE</p>
        </div>
      </div>
    );
  }

  const isUp = ticker.change >= 0;
  const chartColor = isUp ? "#00FF9D" : "#FF2855";

  const firstPrice = chartData[0]?.price ?? ticker.price;
  const periodChange = ticker.price - firstPrice;
  const periodChangePct = (periodChange / firstPrice) * 100;

  const STATUS_LABELS: Record<string, string> = {
    regular: "REG SESSION",
    "pre-market": "PRE-MARKET",
    "after-hours": "AFTER-HOURS",
    overnight: "OVERNIGHT",
    "24hr": "24HR TRADING",
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 flex items-center gap-4">
        <button onClick={nav.goBack} className="text-muted hover:text-text transition-colors cursor-pointer flex-shrink-0">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 bg-panel-alt border border-edge flex items-center justify-center text-[9px] font-display font-700 text-muted flex-shrink-0">
            {ticker.ticker}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display font-700 text-bright text-lg tracking-widest">{ticker.name}</h1>
              {ticker.sector && <span className="font-mono text-[9px] px-2 py-0.5 border border-brand/30 text-brand bg-brand/5 tracking-widest">{ticker.sector.toUpperCase()}</span>}
              <span className="font-mono text-[9px] px-2 py-0.5 border border-edge text-muted tracking-widest">{STATUS_LABELS[ticker.change]}</span>
            </div>
            <p className="text-xs text-muted truncate">{ticker.name}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => changeWatchList(tickerId)}
            className={`px-3 py-1.5 border text-[10px] font-display font-600 tracking-widest transition-all cursor-pointer ${
              watchlist.includes(tickerId.toUpperCase())
                ? "border-amber/50 text-amber bg-amber/5"
                : "border-edge text-muted hover:border-muted"
            }`}
          >
            { watchlist.includes(tickerId.toUpperCase()) ? "★ WATCHING" : "☆ WATCH"}
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        <div className="lg:grid lg:grid-cols-[1fr_380px] gap-5">

          {/* Left: price + chart + buy/sell */}
          <div className="space-y-4">
            {/* Price block */}
            <div className="hud-card p-4 lg:p-5">
              <div className="flex items-end justify-between flex-wrap gap-4">
                <div>
                  <p className="font-mono text-[10px] text-muted tracking-widest mb-1">LAST PRICE</p>
                  <p className={`font-mono text-3xl lg:text-4xl font-600 text-bright ${isUp ? "glow-bull" : "glow-bear"}`}>
                    {fmtCurrency(ticker.price)}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className={`font-mono text-sm font-600 ${isUp ? "text-bull" : "text-bear"}`}>
                      {isUp ? "+" : ""}{fmtCurrency(ticker.change)} ({isUp ? "+" : ""}{ticker.changePct?.toFixed(2)}%)
                    </span>
                    <span className="font-mono text-[10px] text-dim tracking-wide">TODAY</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-right">
                  <div>
                    <p className="font-mono text-[9px] text-dim tracking-wider">All Time HIGH</p>
                    <p className="font-mono text-xs text-bull">{fmtCurrency(ticker.allTimeHigh)}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-dim tracking-wider">All Time LOW</p>
                    <p className="font-mono text-xs text-bear">{fmtCurrency(ticker.allTimeLow)}</p>
                  </div>
                </div>
              </div>

              {/* 52w range bar */}
              <div className="mt-4">
                <div className="h-1 bg-edge relative">
                  <div
                    className="absolute top-0 h-full bg-gradient-to-r from-bear to-bull"
                    style={{ width: `${Math.min(100, ((ticker.price - ticker.allTimeLow) / (ticker.allTimeHigh - ticker.allTimeLow)) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="hud-card overflow-hidden">
              <div className="px-4 pt-3 pb-2 flex items-center gap-2 flex-wrap">
                <div className="flex gap-1">
                  {PERIODS.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPeriod(p)}
                      className={`px-2.5 py-1 text-[10px] font-display font-600 tracking-widest transition-colors cursor-pointer ${
                        period === p ? "bg-brand/10 border border-brand/50 text-brand" : "text-muted border border-transparent hover:text-text"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <div className="ml-auto">
                  <span className={`font-mono text-sm font-600 ${periodChange >= 0 ? "text-bull" : "text-bear"}`}>
                    {periodChange >= 0 ? "+" : ""}{periodChangePct.toFixed(2)}%
                  </span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: 4 }}>
                  <defs>
                    <linearGradient id={`tg-${tickerId}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartColor} stopOpacity={0.28} />
                      <stop offset="100%" stopColor={chartColor} stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <YAxis domain={["auto", "auto"]} hide />
                  <Area type="monotone" dataKey="price" stroke={chartColor} strokeWidth={2} fill={`url(#tg-${tickerId})`} dot={false} activeDot={{ r: 3, fill: chartColor, stroke: "none" }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      return (
                        <div className="bg-panel-alt border border-edge px-3 py-2 text-xs shadow-[0_0_16px_rgba(0,229,255,0.1)]">
                          <p className="font-mono text-[10px] text-muted tracking-wider">{payload[0].payload.date}</p>
                          <p className="font-mono font-600 text-bright">{fmtCurrency(Number(payload[0].value))}</p>
                        </div>
                      );
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Buy / Sell */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => nav.goToExecution(tickerId)}
                className="relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-bull/10 border border-bull/40 group-hover:bg-bull/20 transition-all" />
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-bull" />
                <div className="relative py-4 font-display font-700 text-bull tracking-[0.3em] text-sm glow-bull">
                  BUY
                </div>
              </button>
              <button
                onClick={() => nav.goToExecution(tickerId)}
                className="relative group cursor-pointer"
              >
                <div className="absolute inset-0 bg-bear/10 border border-bear/40 group-hover:bg-bear/20 transition-all" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-bear" />
                <div className="relative py-4 font-display font-700 text-bear tracking-[0.3em] text-sm glow-bear">
                  SELL
                </div>
              </button>
            </div>
          </div>

          {/* Right: fundamentals */}
          <div className="mt-4 lg:mt-0 space-y-4">
            {/* Key stats */}
            <div className="hud-card overflow-hidden">
              <div className="px-4 py-3 border-b border-edge">
                <p className="font-mono text-[10px] text-muted tracking-widest">FUNDAMENTALS</p>
              </div>
              <div className="px-4">
                {ticker.marketCap &&<InfoRow label="MARKET CAP" value={ ticker.marketCap.toLocaleString()} />}
                {ticker.volume && <InfoRow label="VOLUME" value={ticker.volume.toLocaleString() } />}
                {ticker.avgVolume &&<InfoRow label="AVG. VOLUME" value={ ticker.avgVolume.toLocaleString()} />}
                {ticker.turnover &&<InfoRow label="TURNOVER" value={ ticker.turnover.toLocaleString()} />}
                {ticker.tickerType ==="stock" &&(
                  <InfoRow label="All Time High" value={ticker.allTimeHigh? ticker.allTimeHigh.toLocaleString():""} />)}
                {ticker.tickerType ==="stock" &&(
                  <InfoRow label="All Time Low" value={ticker.allTimeLow? ticker.allTimeLow.toLocaleString():""} />)}
                {ticker.peRatio  && <InfoRow label="P/E RATIO" value={ ticker.peRatio ? ticker.peRatio.toFixed(2) : "Unknown"} />}
                {ticker.eps  && <InfoRow label="EPS (TTM)" value={ticker.eps? ticker.eps.toLocaleString():"Unknown"} />}
                {ticker.totalShares  && <InfoRow label="TOTAL SHARES" value={ticker.totalShares ? ticker.totalShares.toLocaleString():""} />}
                {ticker.floatShares  && <InfoRow label="FLOAT SHARES" value={ticker.floatShares ?ticker.floatShares.toLocaleString() : ""} />}
              </div>
            </div>

            {/* Earnings */}
            {/* {ticker.nextEarnings && (
              <div className="hud-card overflow-hidden">
                <div className="px-4 py-3 border-b border-edge flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5 text-amber">
                    <rect x="3" y="4" width="18" height="18" rx="1" /><path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
                  </svg>
                  <p className="font-mono text-[10px] text-muted tracking-widest">UPCOMING EARNINGS</p>
                </div>
                <div className="px-4 py-3 space-y-2">
                  <div className="flex justify-between">
                    <p className="font-mono text-[10px] text-dim tracking-widest">DATE</p>
                    <p className="font-mono text-sm text-amber font-500">{fmtDate(ticker.nextEarnings)}</p>
                  </div>
                  <div className="flex justify-between">
                    <p className="font-mono text-[10px] text-dim tracking-widest">SESSION</p>
                    <p className="font-mono text-xs text-text">After Market Close</p>
                  </div>
                  <div className="flex justify-between">
                    <p className="font-mono text-[10px] text-dim tracking-widest">PERIOD</p>
                    <p className="font-mono text-xs text-text">Quarterly Report</p>
                  </div>
                </div>
              </div>
            )} */}

            {/* Dividend */}
            {/* {ticker.dividend !== undefined && ticker.dividend > 0 && (
              <div className="hud-card overflow-hidden">
                <div className="px-4 py-3 border-b border-edge flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3.5 h-3.5 text-bull">
                    <circle cx="12" cy="12" r="9" /><path d="M12 7v10M9 10h4.5a1.5 1.5 0 010 3H10a1.5 1.5 0 000 3H14" strokeLinecap="round" />
                  </svg>
                  <p className="font-mono text-[10px] text-muted tracking-widest">DIVIDEND INFO</p>
                </div>
                <div className="px-4 py-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="font-mono text-[9px] text-dim tracking-widest">ANNUAL</p>
                    <p className="font-mono text-base font-600 text-bright mt-1">{fmtCurrency(ticker.dividend)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] text-dim tracking-widest">YIELD</p>
                    <p className="font-mono text-base font-600 text-bull mt-1">{ticker.dividendYield?.toFixed(2)}%</p>
                  </div>
                </div>
              </div>
            )} */}

            {/* About */}
            {/* <div className="hud-card p-4">
              <p className="font-mono text-[10px] text-muted tracking-widest mb-2">ABOUT</p>
              <p className="text-xs text-muted leading-relaxed">{ticker.description}</p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
