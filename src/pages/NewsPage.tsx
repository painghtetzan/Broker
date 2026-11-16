import { useState } from "react";
import { EARNINGS_EVENTS, DIVIDEND_EVENTS, IPO_EVENTS, fmtCurrency, fmtDate, daysUntil } from "../data/mockData";
import { NavActions } from "../App";

interface Props {
  nav: NavActions;
}

function DaysChip({ days }: { days: number }) {
  if (days < 0) return <span className="font-mono text-[9px] text-dim tracking-widest">PAST</span>;
  if (days === 0) return <span className="font-mono text-[9px] text-bear tracking-widest glow-bear">TODAY</span>;
  if (days <= 7) return <span className="font-mono text-[9px] text-amber tracking-widest">{days}D</span>;
  return <span className="font-mono text-[9px] text-muted tracking-widest">{days}D</span>;
}

export default function NewsPage({ nav }: Props) {
  const [activeSection, setActiveSection] = useState<"earnings" | "dividends" | "ipos">("earnings");

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="font-display font-700 text-bright text-lg tracking-widest">NEWS FEED</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-bull live-dot" />
              <span className="font-mono text-[10px] text-muted tracking-widest hidden lg:block">LIVE FEED</span>
            </div>
          </div>
          <p className="font-mono text-[10px] text-dim tracking-widest hidden lg:block">UPDATED 09:42 EDT</p>
        </div>

        {/* Section tabs */}
        <div className="flex border border-edge">
          {([
            { id: "earnings" as const, label: "EARNINGS" },
            { id: "dividends" as const, label: "DIVIDENDS" },
            { id: "ipos" as const, label: "IPO PIPELINE" },
          ]).map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`flex-1 py-2 text-[10px] font-display font-600 tracking-widest transition-colors cursor-pointer border-r border-edge last:border-0 ${
                activeSection === s.id ? "bg-brand/5 text-brand" : "text-dim hover:text-muted"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        {/* Desktop: 3-column layout */}
        <div className="hidden lg:grid grid-cols-3 gap-5 h-full">
          {/* Earnings */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-amber" />
              <p className="font-display font-700 text-bright tracking-widest text-sm">EARNINGS CALENDAR</p>
            </div>
            {EARNINGS_EVENTS.map((event) => {
              const days = daysUntil(event.date);
              return (
                <div key={event.id} className="hud-card p-4 space-y-3 hover:border-brand/20 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display font-700 text-bright tracking-widest">{event.ticker}</p>
                      <p className="font-mono text-xs text-muted mt-0.5">{event.name}</p>
                    </div>
                    <DaysChip days={days} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="font-mono text-[9px] text-dim tracking-widest">EPS EST.</p>
                      <p className="font-mono text-sm text-bright">${event.epsEstimate.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[9px] text-dim tracking-widest">REVENUE EST.</p>
                      <p className="font-mono text-sm text-bright">${event.revenueEstimateBn.toFixed(1)}B</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-edge pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-3 h-3 text-muted">
                        <rect x="3" y="4" width="18" height="18" rx="1" /><path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
                      </svg>
                      <p className="font-mono text-[10px] text-muted">{fmtDate(event.date)}</p>
                    </div>
                    <p className="font-mono text-[9px] text-dim tracking-widest capitalize">
                      {event.time === "after-close" ? "After Close" : event.time === "before-open" ? "Before Open" : "During Market"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[9px] text-dim">{event.quarter}</p>
                    <p className="font-mono text-[9px] text-muted">Mkt Cap ${event.marketCapBn}B</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dividends */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-bull" />
              <p className="font-display font-700 text-bright tracking-widest text-sm">DIVIDEND EVENTS</p>
            </div>
            {DIVIDEND_EVENTS.map((event) => {
              const days = daysUntil(event.exDate);
              return (
                <div key={event.id} className="hud-card p-4 space-y-3 hover:border-brand/20 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display font-700 text-bright tracking-widest">{event.ticker}</p>
                      <p className="font-mono text-xs text-muted mt-0.5">{event.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-lg font-600 text-bull">{fmtCurrency(event.amount)}</p>
                      <p className="font-mono text-[10px] text-bull/70">{event.yieldPct.toFixed(2)}% yield</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 border-t border-edge pt-2.5">
                    <div>
                      <p className="font-mono text-[9px] text-dim tracking-widest">EX-DATE</p>
                      <p className="font-mono text-xs text-text">{fmtDate(event.exDate)}</p>
                      <p className="font-mono text-[9px] text-amber mt-0.5"><DaysChip days={days} /></p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[9px] text-dim tracking-widest">PAY DATE</p>
                      <p className="font-mono text-xs text-text">{fmtDate(event.payDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[9px] text-dim tracking-widest capitalize">{event.frequency}</p>
                    <div className="w-16 h-1 bg-edge relative">
                      <div className="absolute top-0 left-0 h-full bg-bull" style={{ width: `${Math.min(100, event.yieldPct * 15)}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* IPOs */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-violet" />
              <p className="font-display font-700 text-bright tracking-widest text-sm">IPO PIPELINE</p>
            </div>
            {IPO_EVENTS.map((event) => {
              const days = daysUntil(event.date);
              const statusCls = {
                upcoming: "border-amber/40 text-amber bg-amber/5",
                priced: "border-brand/40 text-brand bg-brand/5",
                trading: "border-bull/40 text-bull bg-bull/5",
              }[event.status];
              return (
                <div key={event.id} className="hud-card p-4 space-y-3 hover:border-brand/20 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-display font-700 text-bright tracking-widest">{event.name}</p>
                        <span className="font-mono text-[9px] text-muted">{event.ticker}</span>
                      </div>
                      <p className="font-mono text-[10px] text-muted mt-0.5">{event.sector} · {event.exchange}</p>
                    </div>
                    <span className={`font-mono text-[9px] px-2 py-0.5 border tracking-widest flex-shrink-0 ${statusCls}`}>
                      {event.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="font-mono text-[9px] text-dim tracking-widest">PRICE RANGE</p>
                      <p className="font-mono text-sm text-bright">${event.priceRangeLow}–${event.priceRangeHigh}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[9px] text-dim tracking-widest">SHARES</p>
                      <p className="font-mono text-sm text-bright">{event.sharesMn}M</p>
                    </div>
                  </div>
                  <div className="border-t border-edge pt-2.5">
                    <p className="font-mono text-[10px] text-muted leading-relaxed">{event.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] text-muted">{fmtDate(event.date)}</p>
                    <DaysChip days={days} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: tabbed single column */}
        <div className="lg:hidden space-y-3">
          {activeSection === "earnings" && EARNINGS_EVENTS.map((event) => {
            const days = daysUntil(event.date);
            return (
              <div key={event.id} className="hud-card p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display font-700 text-bright tracking-widest">{event.ticker}</p>
                    <p className="font-mono text-xs text-muted">{event.quarter} · {fmtDate(event.date)}</p>
                  </div>
                  <DaysChip days={days} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="font-mono text-[9px] text-dim">EPS EST.</p>
                    <p className="font-mono text-sm text-bright">${event.epsEstimate.toFixed(2)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] text-dim">REV EST.</p>
                    <p className="font-mono text-sm text-bright">${event.revenueEstimateBn.toFixed(1)}B</p>
                  </div>
                </div>
              </div>
            );
          })}

          {activeSection === "dividends" && DIVIDEND_EVENTS.map((event) => {
            const days = daysUntil(event.exDate);
            return (
              <div key={event.id} className="hud-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display font-700 text-bright tracking-widest">{event.ticker}</p>
                    <p className="font-mono text-xs text-muted">{event.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-base font-600 text-bull">{fmtCurrency(event.amount)}</p>
                    <p className="font-mono text-[10px] text-bull/70">{event.yieldPct.toFixed(2)}%</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 border-t border-edge pt-2.5">
                  <div>
                    <p className="font-mono text-[9px] text-dim">EX-DATE</p>
                    <p className="font-mono text-xs text-text">{fmtDate(event.exDate)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] text-dim">PAY DATE</p>
                    <p className="font-mono text-xs text-text">{fmtDate(event.payDate)}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {activeSection === "ipos" && IPO_EVENTS.map((event) => {
            const days = daysUntil(event.date);
            const statusCls = {
              upcoming: "border-amber/40 text-amber",
              priced: "border-brand/40 text-brand",
              trading: "border-bull/40 text-bull",
            }[event.status];
            return (
              <div key={event.id} className="hud-card p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display font-700 text-bright tracking-widest">{event.name}</p>
                    <p className="font-mono text-xs text-muted">{event.ticker} · {event.exchange}</p>
                  </div>
                  <span className={`font-mono text-[9px] px-2 py-0.5 border tracking-widest ${statusCls}`}>
                    {event.status.toUpperCase()}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="font-mono text-[9px] text-dim">PRICE RANGE</p>
                    <p className="font-mono text-sm text-bright">${event.priceRangeLow}–${event.priceRangeHigh}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] text-dim">DATE</p>
                    <p className="font-mono text-sm text-bright">{fmtDate(event.date)}</p>
                  </div>
                </div>
                <p className="font-mono text-[10px] text-muted leading-relaxed border-t border-edge pt-2">{event.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
