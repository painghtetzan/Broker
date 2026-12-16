import { useState } from "react";
import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";
import { User, PORTFOLIO_HISTORY } from "../data/mockData";
import { NavActions } from "../App";
import { useAccount } from "../hooks/useAccount";
import type { PositionDto } from "../Types/api.types";

interface Props {
  user: User;
  nav: NavActions;
}

type DisplayCurrency = "USD" | "SGD";

// Default FX rate (1 USD = 1.34 SGD) — swap for live rate later
const DEFAULT_USD_TO_SGD = 1.34;

const PERIODS = ["1W", "1M", "3M", "6M", "ALL"];

function getSlice(period: string) {
  const len = PORTFOLIO_HISTORY.length;
  switch (period) {
    case "1W": return PORTFOLIO_HISTORY.slice(len - 7);
    case "1M": return PORTFOLIO_HISTORY.slice(len - 30);
    case "3M": return PORTFOLIO_HISTORY.slice(len - 60);
    case "6M": return PORTFOLIO_HISTORY.slice(Math.max(0, len - 75));
    default: return PORTFOLIO_HISTORY;
  }
}

function minorToMajor(minor: number): number {
  return minor / 100;
}

function convertCurrency(amount: number, from: string, to: DisplayCurrency): number {
  const src = from.toUpperCase();
  if (src === to) return amount;
  if (src === "USD" && to === "SGD") return amount * DEFAULT_USD_TO_SGD;
  if (src === "SGD" && to === "USD") return amount / DEFAULT_USD_TO_SGD;
  return amount;
}

function formatMoney(amount: number, currency: string): string {
  const sign = amount < 0 ? "-" : "";
  const prefix = currency.toUpperCase() === "SGD" ? "S$" : "$";
  const formatted = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${sign}${prefix}${formatted}`;
}

function PositionRow({ position, onClick }: { position: PositionDto; onClick: () => void }) {
  const qty = Number(position.quantity) || 0;
  const avgPrice = minorToMajor(position.avg_entry_price_minor);
  // Using avgPrice until live WebSocket prices are wired into holdings
  const currentPrice = avgPrice;
  const totalValue = qty * currentPrice;
  const totalCost = qty * avgPrice;
  const pnl = totalValue - totalCost;
  const pnlPct = totalCost > 0 ? (pnl / totalCost) * 100 : 0;
  const isUp = pnl >= 0;

  return (
    <button
      onClick={onClick}
      className="scan-row w-full grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 px-5 py-3.5 border-b border-edge last:border-0 hover:bg-panel-alt cursor-pointer text-left transition-colors"
    >
      <div className="w-9 h-9 bg-panel-alt border border-edge flex items-center justify-center text-[9px] font-display font-700 text-muted tracking-wide flex-shrink-0">
        {position.symbol.slice(0, 3)}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <p className="font-display font-600 text-sm text-bright tracking-wide">{position.symbol}</p>
          <span className="font-mono text-[9px] text-dim border border-edge px-1">{position.currency}</span>
        </div>
        <p className="text-xs text-muted font-mono mt-0.5">
          {qty < 1 ? qty.toFixed(4) : qty} {position.asset_type === "CRYPTO" ? "units" : "shares"}
          <span className="text-dim ml-2">avg {formatMoney(avgPrice, position.currency)}</span>
        </p>
      </div>
      <div className="text-right">
        <p className={`font-mono text-xs font-500 ${isUp ? "text-bull" : "text-bear"}`}>
          {isUp ? "+" : ""}{pnlPct.toFixed(2)}%
        </p>
        <p className={`font-mono text-[11px] ${isUp ? "text-bull/70" : "text-bear/70"}`}>
          {isUp ? "+" : ""}{formatMoney(pnl, position.currency)}
        </p>
      </div>
      <div className="text-right">
        <p className="font-mono text-sm font-500 text-bright">{formatMoney(totalValue, position.currency)}</p>
        <p className="font-mono text-[11px] text-muted">{formatMoney(currentPrice, position.currency)}</p>
      </div>
    </button>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-40 flex items-end lg:items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md mx-4 bg-panel border border-edge shadow-[0_0_40px_rgba(0,229,255,0.08)]">
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand" />
        <div className="px-6 py-4 border-b border-edge flex items-center justify-between">
          <h3 className="font-display font-600 text-bright tracking-widest text-sm">{title}</h3>
          <button onClick={onClose} className="text-muted hover:text-text cursor-pointer transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default function AccountPage({ user, nav }: Props) {
  const [period, setPeriod] = useState("3M");
  const [displayCurrency, setDisplayCurrency] = useState<DisplayCurrency>("USD");
  const [modal, setModal] = useState<"deposit" | "withdraw" | null>(null);
  const [amount, setAmount] = useState("");

  const { account, cashBalances, positions, loading, error, refresh } = useAccount(user.accountType);

  const chartData = getSlice(period).map((point) => ({
    ...point,
    value: convertCurrency(point.value, "USD", displayCurrency),
  }));
  const firstVal = chartData[0]?.value ?? 0;
  const lastVal = chartData[chartData.length - 1]?.value ?? 0;
  const periodChange = lastVal - firstVal;
  const periodChangePct = firstVal ? (periodChange / firstVal) * 100 : 0;
  const isUp = periodChange >= 0;
  const chartColor = isUp ? "#00FF9D" : "#FF2855";

  // Roll up all cash balances converted into the selected display currency
  const totalCash = cashBalances.reduce(
    (sum, cb) => sum + convertCurrency(minorToMajor(cb.balance_minor), cb.currency, displayCurrency),
    0
  );
  const availableCash = cashBalances.reduce(
    (sum, cb) => sum + convertCurrency(minorToMajor(cb.available_minor), cb.currency, displayCurrency),
    0
  );

  // Roll up all positions converted into the selected display currency
  const investedValue = positions.reduce((sum, p) => {
    const qty = Number(p.quantity) || 0;
    const avgPrice = minorToMajor(p.avg_entry_price_minor);
    return sum + convertCurrency(qty * avgPrice, p.currency, displayCurrency);
  }, 0);

  const totalPortfolio = totalCash + investedValue;
  const activeType = account?.account_type ?? user.accountType;
  const currencyPrefix = displayCurrency === "SGD" ? "S$" : "$";

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <div className="w-2 h-2 rounded-full bg-brand live-dot" />
        <p className="font-mono text-xs text-muted tracking-widest">LOADING {user.accountType.toUpperCase()} ACCOUNT...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 p-6">
        <p className="border border-bear/30 bg-bear/5 px-4 py-3 text-bear font-mono text-xs">{error}</p>
        <button
          onClick={refresh}
          className="px-4 py-2 bg-brand/10 border border-brand/50 text-brand font-display text-xs tracking-widest hover:bg-brand/20 cursor-pointer"
        >
          RETRY
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex items-end gap-6">
          <div>
            <p className="font-mono text-[10px] text-muted tracking-widest mb-1">
              TOTAL PORTFOLIO ({displayCurrency})
            </p>
            <p className="font-mono text-3xl lg:text-4xl font-600 text-bright glow-brand">
              {formatMoney(totalPortfolio, displayCurrency)}
            </p>
          </div>
          <div className="pb-1">
            <p className="font-mono text-xs text-muted">
              AVAILABLE: <span className="text-bright">{formatMoney(availableCash, displayCurrency)}</span>
            </p>
            {cashBalances.length > 0 && (
              <p className="font-mono text-[10px] text-dim mt-0.5">
                {cashBalances
                  .map((cb) => `${cb.currency} ${minorToMajor(cb.balance_minor).toLocaleString()}`)
                  .join(" · ")}
                <span className="ml-2 text-dim/60">(1 USD ≈ {DEFAULT_USD_TO_SGD} SGD)</span>
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {/* Display Currency Toggle */}
          <div className="flex border border-edge bg-panel-alt">
            {(["USD", "SGD"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setDisplayCurrency(c)}
                className={`px-2.5 py-1 text-[10px] font-display font-600 tracking-widest transition-colors cursor-pointer ${
                  displayCurrency === c
                    ? "bg-brand/15 text-brand"
                    : "text-muted hover:text-text"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div
            className={`px-3 py-1 border text-[10px] font-display font-600 tracking-widest ${
              activeType === "demo"
                ? "border-amber/40 text-amber bg-amber/5"
                : "border-bull/40 text-bull bg-bull/5"
            }`}
          >
            {activeType === "demo" ? "DEMO MODE" : "LIVE ACCOUNT"}
          </div>
          <button onClick={() => setModal("deposit")} className="px-4 py-1.5 bg-bull/10 border border-bull/30 text-bull text-[11px] font-display font-600 tracking-widest hover:bg-bull/20 transition-colors cursor-pointer">
            DEPOSIT
          </button>
          <button onClick={() => setModal("withdraw")} className="px-4 py-1.5 bg-panel-alt border border-edge text-muted text-[11px] font-display font-600 tracking-widest hover:text-text hover:border-muted transition-colors cursor-pointer">
            WITHDRAW
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        <div className="lg:grid lg:grid-cols-[1fr_380px] gap-5 h-full">

          {/* Left: chart + stats */}
          <div className="space-y-4">
            {/* Stat strip */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: `CASH (${displayCurrency})`, value: formatMoney(totalCash, displayCurrency), color: "text-bright" },
                { label: `INVESTED (${displayCurrency})`, value: formatMoney(investedValue, displayCurrency), color: "text-bright" },
                { label: "POSITIONS", value: `${positions.length}`, color: "text-brand" },
              ].map((s) => (
                <div key={s.label} className="hud-card p-3 lg:p-4">
                  <p className="font-mono text-[9px] text-muted tracking-widest mb-1">{s.label}</p>
                  <p className={`font-mono font-600 text-sm lg:text-base ${s.color}`}>{s.value}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="hud-card overflow-hidden">
              <div className="px-4 pt-4 pb-2 flex items-center gap-2 flex-wrap">
                <p className="font-mono text-[10px] text-muted tracking-widest mr-2">PORTFOLIO HISTORY</p>
                <div className="flex gap-1">
                  {PERIODS.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPeriod(p)}
                      className={`px-2.5 py-1 text-[10px] font-display font-600 tracking-widest transition-colors cursor-pointer ${
                        period === p
                          ? "bg-brand/10 border border-brand/50 text-brand"
                          : "text-muted hover:text-text border border-transparent"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <div className="ml-auto flex items-center gap-3">
                  <p className={`font-mono text-sm font-600 ${isUp ? "text-bull" : "text-bear"}`}>
                    {isUp ? "+" : ""}{periodChangePct.toFixed(2)}%
                  </p>
                  <p className={`font-mono text-xs ${isUp ? "text-bull/70" : "text-bear/70"}`}>
                    {isUp ? "+" : ""}{formatMoney(periodChange, displayCurrency)}
                  </p>
                </div>
              </div>
              <div className="px-1 pb-2">
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={chartData} margin={{ top: 8, right: 4, bottom: 0, left: 4 }}>
                    <defs>
                      <linearGradient id="portGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={chartColor} stopOpacity={0.25} />
                        <stop offset="100%" stopColor={chartColor} stopOpacity={0.01} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke={chartColor} strokeWidth={2} fill="url(#portGrad)" dot={false} activeDot={{ r: 3, fill: chartColor, stroke: "none" }} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        return (
                          <div className="bg-panel-alt border border-edge px-3 py-2 text-xs shadow-[0_0_16px_rgba(0,229,255,0.1)]">
                            <p className="font-mono text-muted text-[10px] tracking-wider">{payload[0].payload.date}</p>
                            <p className="font-mono font-600 text-bright">
                              {formatMoney(Number(payload[0].value), displayCurrency)}
                            </p>
                          </div>
                        );
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right: holdings */}
          <div className="mt-4 lg:mt-0 flex flex-col gap-4">
            <div className="hud-card overflow-hidden flex flex-col">
              <div className="px-5 py-3 border-b border-edge flex items-center justify-between">
                <p className="font-mono text-[10px] text-muted tracking-widest">HOLDINGS</p>
                <p className="font-mono text-[10px] text-dim">{positions.length} POSITIONS</p>
              </div>
              {/* Table header */}
              <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 px-5 py-2 border-b border-edge">
                <div className="w-9" />
                <p className="font-mono text-[9px] text-dim tracking-widest">ASSET</p>
                <p className="font-mono text-[9px] text-dim tracking-widest text-right">RETURN</p>
                <p className="font-mono text-[9px] text-dim tracking-widest text-right">VALUE</p>
              </div>
              <div className="flex-1 overflow-y-auto">
                {positions.length === 0 ? (
                  <div className="px-5 py-10 text-center">
                    <p className="font-mono text-xs text-muted">NO OPEN POSITIONS</p>
                    <p className="font-mono text-[10px] text-dim mt-1">Place a trade to see your holdings here</p>
                  </div>
                ) : (
                  positions.map((p) => (
                    <PositionRow key={p.id} position={p} onClick={() => nav.goToExecutionHistory(p.id)} />
                  ))
                )}
              </div>
              {/* Total row */}
              <div className="px-5 py-3 border-t border-edge flex items-center justify-between bg-panel-alt/50">
                <p className="font-mono text-[10px] text-muted tracking-widest">TOTAL INVESTED ({displayCurrency})</p>
                <p className="font-mono text-sm font-600 text-bright">{formatMoney(investedValue, displayCurrency)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <Modal title={modal === "deposit" ? "DEPOSIT FUNDS" : "WITHDRAW FUNDS"} onClose={() => { setModal(null); setAmount(""); }}>
          <div className="space-y-4">
            <div>
              <label className="block font-mono text-[10px] text-muted tracking-widest mb-2">
                AMOUNT ({displayCurrency})
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted font-mono text-sm">
                  {currencyPrefix}
                </span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-panel-alt border border-edge px-4 pl-8 py-3 font-mono text-sm text-bright focus:outline-none focus:border-brand transition-colors"
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {["500", "1000", "5000", "10000"].map((v) => (
                <button key={v} onClick={() => setAmount(v)} className="bg-panel-alt border border-edge py-2 font-mono text-xs text-muted hover:text-brand hover:border-brand/50 transition-colors cursor-pointer">
                  {currencyPrefix}{Number(v).toLocaleString()}
                </button>
              ))}
            </div>
            <button
              onClick={() => { setModal(null); setAmount(""); }}
              className="relative w-full cursor-pointer group"
            >
              <div className="absolute inset-0 bg-brand/10 border border-brand/50 group-hover:bg-brand/20 transition-all" />
              <div className="relative py-3 font-display font-600 text-brand tracking-widest text-sm glow-brand">
                {modal === "deposit" ? "DEPOSIT" : "WITHDRAW"} {amount ? `${currencyPrefix}${Number(amount).toLocaleString()}` : ""}
              </div>
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}