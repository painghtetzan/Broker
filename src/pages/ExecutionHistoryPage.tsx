import { HOLDINGS, EXECUTIONS, fmtCurrency, fmtDate, Execution } from "../data/mockData";
import { NavActions } from "../App";

interface Props {
  holdingId: string;
  nav: NavActions;
}

function ExecRow({ exec }: { exec: Execution }) {
  const isBuy = exec.side === "buy";
  return (
    <div className="scan-row grid grid-cols-[auto_1fr_auto] lg:grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-4 border-b border-edge last:border-0 hover:bg-panel-alt transition-colors">
      <span className={`font-display font-700 text-[10px] px-2 py-1 border tracking-widest flex-shrink-0 ${isBuy ? "border-bull/40 text-bull bg-bull/5" : "border-bear/40 text-bear bg-bear/5"}`}>
        {isBuy ? "BUY" : "SELL"}
      </span>
      <div>
        <p className="font-mono text-[10px] text-muted tracking-wider">{fmtDate(exec.date)} · {exec.time}</p>
        <p className="font-mono text-xs text-dim mt-0.5 capitalize">{exec.orderType} order · {exec.orderId}</p>
      </div>
      <div className="text-right hidden lg:block">
        <p className="font-mono text-[9px] text-dim tracking-widest">SHARES</p>
        <p className="font-mono text-sm text-bright">{exec.shares < 1 ? exec.shares.toFixed(4) : exec.shares}</p>
      </div>
      <div className="text-right hidden lg:block">
        <p className="font-mono text-[9px] text-dim tracking-widest">FILL PRICE</p>
        <p className="font-mono text-sm text-text">{fmtCurrency(exec.fillPrice)}</p>
      </div>
      <div className="text-right hidden lg:block">
        <p className="font-mono text-[9px] text-dim tracking-widest">FEE</p>
        <p className="font-mono text-xs text-muted">{fmtCurrency(exec.platformFee)}</p>
      </div>
      <div className="text-right">
        <p className="font-mono text-[9px] text-dim tracking-widest">TOTAL</p>
        <p className="font-mono text-sm font-600 text-bright">{fmtCurrency(exec.totalAmount)}</p>
      </div>
    </div>
  );
}

export default function ExecutionHistoryPage({ holdingId, nav }: Props) {
  const holding = HOLDINGS.find((h) => h.id === holdingId);
  const execs = EXECUTIONS[holdingId] ?? [];

  if (!holding) return null;

  const totalValue = holding.shares * holding.currentPrice;
  const totalCost = holding.shares * holding.avgCost;
  const pnl = totalValue - totalCost;
  const pnlPct = (pnl / totalCost) * 100;
  const isUp = pnl >= 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 flex items-center gap-4">
        <button onClick={nav.goBack} className="text-muted hover:text-text transition-colors cursor-pointer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div>
          <h1 className="font-display font-700 text-bright tracking-widest">{holding.ticker} · EXECUTION HISTORY</h1>
          <p className="text-xs text-muted">{holding.name}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        {/* Summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {[
            { label: "CURRENT VALUE", value: fmtCurrency(totalValue), cls: "text-bright glow-brand" },
            { label: "TOTAL P&L", value: `${isUp ? "+" : ""}${fmtCurrency(pnl)}`, cls: isUp ? "text-bull glow-bull" : "text-bear glow-bear" },
            { label: "AVG. COST", value: fmtCurrency(holding.avgCost), cls: "text-text" },
            { label: "RETURN %", value: `${isUp ? "+" : ""}${pnlPct.toFixed(2)}%`, cls: isUp ? "text-bull" : "text-bear" },
          ].map((s) => (
            <div key={s.label} className="hud-card p-4">
              <p className="font-mono text-[9px] text-muted tracking-widest mb-1">{s.label}</p>
              <p className={`font-mono font-600 text-base ${s.cls}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
          {[
            { label: "SHARES HELD", value: holding.shares < 1 ? holding.shares.toFixed(4) : String(holding.shares) },
            { label: "MKT PRICE", value: fmtCurrency(holding.currentPrice) },
            { label: "EXECUTIONS", value: String(execs.length) },
          ].map((s) => (
            <div key={s.label} className="hud-card p-3">
              <p className="font-mono text-[9px] text-dim tracking-widest">{s.label}</p>
              <p className="font-mono text-sm text-text mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="hud-card overflow-hidden">
          {/* Table headers - desktop */}
          <div className="hidden lg:grid grid-cols-[auto_1fr_auto_auto_auto_auto] gap-4 px-5 py-2.5 border-b border-edge bg-panel-alt/40">
            <div className="w-12" />
            <p className="font-mono text-[9px] text-dim tracking-widest">DATE / ORDER ID</p>
            <p className="font-mono text-[9px] text-dim tracking-widest text-right">SHARES</p>
            <p className="font-mono text-[9px] text-dim tracking-widest text-right">FILL PRICE</p>
            <p className="font-mono text-[9px] text-dim tracking-widest text-right">FEE</p>
            <p className="font-mono text-[9px] text-dim tracking-widest text-right">TOTAL</p>
          </div>
          {execs.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-mono text-sm text-dim tracking-widest">NO EXECUTIONS FOUND</p>
            </div>
          ) : (
            execs.map((exec) => <ExecRow key={exec.id} exec={exec} />)
          )}
        </div>
      </div>
    </div>
  );
}
