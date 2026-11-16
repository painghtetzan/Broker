import { useState } from "react";
import { Order, fmtCurrency, fmtDate } from "../data/mockData";
import { NavActions } from "../App";

interface Props {
  orders: Order[];
  nav: NavActions;
}

const STATUS_CLS: Record<string, string> = {
  pending: "border-amber/40 text-amber bg-amber/5",
  filled: "border-bull/40 text-bull bg-bull/5",
  cancelled: "border-dim/40 text-dim bg-dim/5",
};

function OrderRow({ order, onCancel }: { order: Order; onCancel?: () => void }) {
  const isBuy = order.side === "buy";
  return (
    <div className="scan-row grid grid-cols-[auto_1fr_auto] lg:grid-cols-[auto_auto_1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-4 border-b border-edge last:border-0 hover:bg-panel-alt transition-colors">
      {/* Side badge */}
      <span className={`font-display font-700 text-[10px] px-2 py-1 border tracking-widest flex-shrink-0 ${isBuy ? "border-bull/40 text-bull bg-bull/5" : "border-bear/40 text-bear bg-bear/5"}`}>
        {isBuy ? "BUY" : "SELL"}
      </span>

      {/* Status - desktop */}
      <span className={`hidden lg:inline font-mono text-[9px] px-2 py-1 border tracking-widest flex-shrink-0 ${STATUS_CLS[order.status]}`}>
        {order.status.toUpperCase()}
      </span>

      {/* Info */}
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-display font-600 text-sm text-bright tracking-wide">{order.ticker}</p>
          <p className="font-mono text-[10px] text-muted capitalize">{order.orderType}</p>
          <span className={`lg:hidden font-mono text-[9px] px-1.5 py-0.5 border tracking-widest ${STATUS_CLS[order.status]}`}>
            {order.status.toUpperCase()}
          </span>
        </div>
        <p className="font-mono text-xs text-dim mt-0.5 truncate">
          {order.name} · {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </p>
      </div>

      {/* Qty - desktop */}
      <div className="hidden lg:block text-right">
        <p className="font-mono text-[9px] text-dim tracking-widest">QTY</p>
        <p className="font-mono text-sm text-text">{order.quantity < 1 ? order.quantity.toFixed(4) : order.quantity}</p>
      </div>

      {/* Price - desktop */}
      <div className="hidden lg:block text-right">
        <p className="font-mono text-[9px] text-dim tracking-widest">{order.limitPrice ? "LIMIT" : order.avgFillPrice ? "FILL" : "PRICE"}</p>
        <p className="font-mono text-sm text-text">{fmtCurrency(order.limitPrice ?? order.avgFillPrice ?? 0)}</p>
      </div>

      {/* Total */}
      <div className="text-right">
        <p className="font-mono text-[9px] text-dim tracking-widest hidden lg:block">TOTAL</p>
        <p className="font-mono text-sm font-600 text-bright">{fmtCurrency(order.totalValue)}</p>
      </div>

      {/* Cancel */}
      <div className="flex-shrink-0">
        {order.status === "pending" && onCancel ? (
          <button
            onClick={onCancel}
            className="font-mono text-[9px] text-bear border border-bear/30 hover:border-bear/60 px-2.5 py-1.5 tracking-widest transition-colors cursor-pointer"
          >
            CANCEL
          </button>
        ) : (
          <div className="w-16" />
        )}
      </div>
    </div>
  );
}

export default function OrderPage({ orders, nav }: Props) {
  const [tab, setTab] = useState<"pending" | "history">("pending");

  const pending = orders.filter((o) => o.status === "pending");
  const history = orders.filter((o) => o.status !== "pending");
  const displayed = tab === "pending" ? pending : history;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="font-display font-700 text-bright text-lg tracking-widest">ORDERS</h1>
          {pending.length > 0 && (
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-amber live-dot" />
              <span className="font-mono text-[10px] text-amber tracking-widest">{pending.length} PENDING</span>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex border border-edge">
          {(["pending", "history"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 text-[10px] font-display font-600 tracking-widest transition-colors cursor-pointer border-r border-edge last:border-0 ${
                tab === t ? "bg-brand/5 text-brand" : "text-dim hover:text-muted"
              }`}
            >
              {t === "pending" ? `PENDING (${pending.length})` : `HISTORY (${history.length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Table header - desktop */}
      <div className="hidden lg:grid grid-cols-[auto_auto_1fr_auto_auto_auto_auto] gap-4 px-5 py-2.5 border-b border-edge bg-panel-alt/30">
        <div className="w-12" />
        <div className="w-20" />
        <p className="font-mono text-[9px] text-dim tracking-widest">ASSET</p>
        <p className="font-mono text-[9px] text-dim tracking-widest text-right">QTY</p>
        <p className="font-mono text-[9px] text-dim tracking-widest text-right">PRICE</p>
        <p className="font-mono text-[9px] text-dim tracking-widest text-right">TOTAL</p>
        <div className="w-16" />
      </div>

      {/* Orders list */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-panel">
          {displayed.length === 0 ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-12 h-12 border border-edge mx-auto flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-dim">
                  <rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 8h6M9 12h6M9 16h4" strokeLinecap="round" />
                </svg>
              </div>
              <p className="font-mono text-sm text-dim tracking-widest">
                {tab === "pending" ? "NO PENDING ORDERS" : "NO ORDER HISTORY"}
              </p>
              {tab === "pending" && (
                <button onClick={() => nav.goToMain("market")} className="font-mono text-[10px] text-brand hover:text-brand/80 tracking-widest cursor-pointer">
                  → BROWSE MARKETS
                </button>
              )}
            </div>
          ) : (
            displayed.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                onCancel={order.status === "pending" ? () => nav.cancelOrder(order.id) : undefined}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
