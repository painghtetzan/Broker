import { useState } from "react";
import { TICKERS, User, fmtCurrency } from "../data/mockData";
import { NavActions } from "../App";

interface Props {
  tickerId: string;
  user: User;
  nav: NavActions;
}

type TradeMode = "shares" | "options" | "spot" | "leverage";

export default function ExecutionPage({ tickerId, user, nav }: Props) {
  const ticker = TICKERS.find((t) => t.id === tickerId);
  const isStock = ticker?.type === "stock";

  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [mode, setMode] = useState<TradeMode>(isStock ? "shares" : "spot");
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [qty, setQty] = useState("");
  const [limitPrice, setLimitPrice] = useState("");
  const [leverage, setLeverage] = useState(2);
  const [optionType, setOptionType] = useState<"call" | "put">("call");
  const [strikePrice, setStrikePrice] = useState("");
  const [expiry, setExpiry] = useState("2026-09-20");

  if (!ticker) return null;

  const price = orderType === "limit" && limitPrice ? Number(limitPrice) : ticker.price;
  const qtyNum = Number(qty) || 0;
  let estimatedCost = qtyNum * price;
  if (mode === "leverage") estimatedCost = estimatedCost / leverage;

  const maxQty = mode === "leverage"
    ? Math.floor((user.cashBalance * leverage) / ticker.price)
    : Math.floor(user.cashBalance / ticker.price);

  const handleSubmit = () => {
    if (!qtyNum) return;
    nav.placeOrder({
      ticker: ticker.symbol,
      name: ticker.name,
      side,
      orderType,
      limitPrice: orderType === "limit" ? Number(limitPrice) : undefined,
      quantity: qtyNum,
      filledQuantity: orderType === "market" ? qtyNum : 0,
      avgFillPrice: orderType === "market" ? ticker.price : undefined,
      totalValue: estimatedCost,
      status: orderType === "market" ? "filled" : "pending",
      assetType: ticker.type,
    });
  };

  const modes = isStock
    ? [{ id: "shares" as TradeMode, label: "SHARES" }, { id: "options" as TradeMode, label: "OPTIONS" }]
    : [{ id: "spot" as TradeMode, label: "SPOT" }, { id: "leverage" as TradeMode, label: "LEVERAGE" }];

  const isBuy = side === "buy";

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-edge bg-panel/50 flex items-center gap-4">
        <button onClick={nav.goBack} className="text-muted hover:text-text transition-colors cursor-pointer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-display font-700 text-bright tracking-widest">PLACE ORDER · {ticker.symbol}</h1>
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="font-mono text-sm text-text">{fmtCurrency(ticker.price)}</span>
            <span className={`font-mono text-xs font-600 ${ticker.change >= 0 ? "text-bull" : "text-bear"}`}>
              {ticker.change >= 0 ? "+" : ""}{ticker.changePct.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-lg mx-auto px-4 lg:px-6 py-5 space-y-4">

          {/* Buy / Sell toggle */}
          <div className="grid grid-cols-2 border border-edge">
            {(["buy", "sell"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSide(s)}
                className={`py-3 font-display font-700 tracking-[0.25em] text-sm transition-all cursor-pointer ${
                  side === s
                    ? s === "buy"
                      ? "bg-bull/10 text-bull border-b-2 border-bull glow-bull"
                      : "bg-bear/10 text-bear border-b-2 border-bear glow-bear"
                    : "text-dim hover:text-muted"
                }`}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mode tabs */}
          <div className="flex border border-edge">
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`flex-1 py-2 text-[10px] font-display font-600 tracking-widest border-r border-edge last:border-0 transition-colors cursor-pointer ${
                  mode === m.id ? "bg-brand/5 text-brand" : "text-dim hover:text-muted"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Options config */}
          {mode === "options" && (
            <div className="hud-card p-4 space-y-3">
              <div className="grid grid-cols-2 border border-edge">
                {(["call", "put"] as const).map((ot) => (
                  <button
                    key={ot}
                    onClick={() => setOptionType(ot)}
                    className={`py-2.5 text-[10px] font-display font-700 tracking-widest transition-all cursor-pointer border-r border-edge last:border-0 ${
                      optionType === ot
                        ? ot === "call" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear"
                        : "text-dim hover:text-muted"
                    }`}
                  >
                    {ot.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[9px] text-muted tracking-widest mb-1.5">STRIKE PRICE</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted font-mono text-sm">$</span>
                    <input type="number" value={strikePrice} onChange={(e) => setStrikePrice(e.target.value)} placeholder={ticker.price.toFixed(0)}
                      className="w-full bg-panel-alt border border-edge pl-6 pr-3 py-2.5 font-mono text-sm text-bright focus:outline-none focus:border-brand" />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[9px] text-muted tracking-widest mb-1.5">EXPIRY</label>
                  <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)}
                    className="w-full bg-panel-alt border border-edge px-3 py-2.5 text-sm text-bright focus:outline-none focus:border-brand" />
                </div>
              </div>
              <p className="font-mono text-[10px] text-muted">Est. premium: ~{fmtCurrency(ticker.price * 0.05)} / contract</p>
            </div>
          )}

          {/* Leverage config */}
          {mode === "leverage" && (
            <div className="hud-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] text-muted tracking-widest">LEVERAGE RATIO</p>
                <p className="font-display font-700 text-brand text-xl glow-brand">{leverage}×</p>
              </div>
              <input type="range" min={2} max={20} step={1} value={leverage} onChange={(e) => setLeverage(Number(e.target.value))} className="w-full accent-brand" />
              <div className="flex justify-between font-mono text-[9px] text-dim">
                {[2, 5, 10, 15, 20].map((v) => <span key={v}>{v}×</span>)}
              </div>
              <div className="border border-bear/30 bg-bear/5 p-3">
                <p className="font-mono text-[10px] text-bear tracking-widest font-600">⚠ RISK WARNING</p>
                <p className="font-mono text-[10px] text-muted mt-1 leading-relaxed">Leverage amplifies both gains and losses. You may lose more than your margin deposit.</p>
              </div>
            </div>
          )}

          {/* Order type */}
          <div className="flex border border-edge">
            {(["market", "limit"] as const).map((ot) => (
              <button
                key={ot}
                onClick={() => setOrderType(ot)}
                className={`flex-1 py-2 text-[10px] font-display font-600 tracking-widest border-r border-edge last:border-0 transition-colors cursor-pointer capitalize ${
                  orderType === ot ? "bg-brand/5 text-brand" : "text-dim hover:text-muted"
                }`}
              >
                {ot.toUpperCase()} ORDER
              </button>
            ))}
          </div>

          {/* Limit price */}
          {orderType === "limit" && (
            <div>
              <label className="block font-mono text-[9px] text-muted tracking-widest mb-1.5">LIMIT PRICE</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted font-mono">$</span>
                <input type="number" value={limitPrice} onChange={(e) => setLimitPrice(e.target.value)}
                  placeholder={ticker.price.toFixed(ticker.price < 10 ? 4 : 2)}
                  className="w-full bg-panel border border-edge pl-7 pr-4 py-3 font-mono text-sm text-bright focus:outline-none focus:border-brand" />
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-mono text-[9px] text-muted tracking-widest">
                {mode === "options" ? "CONTRACTS" : isStock ? "SHARES" : "UNITS"}
              </label>
              <button onClick={() => setQty(maxQty.toString())} className="font-mono text-[9px] text-brand hover:text-brand/80 tracking-widest cursor-pointer">
                MAX: {maxQty}
              </button>
            </div>
            <input type="number" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0"
              className="w-full bg-panel border border-edge px-4 py-3 font-mono text-sm text-bright focus:outline-none focus:border-brand" />
          </div>

          {/* Order summary */}
          <div className="hud-card p-4 space-y-2.5">
            <div className="flex justify-between items-center">
              <p className="font-mono text-[10px] text-muted tracking-widest">EST. {isBuy ? "COST" : "PROCEEDS"}</p>
              <p className="font-mono font-600 text-bright">{fmtCurrency(estimatedCost)}</p>
            </div>
            {mode === "leverage" && (
              <div className="flex justify-between items-center">
                <p className="font-mono text-[10px] text-muted tracking-widest">MARGIN REQUIRED</p>
                <p className="font-mono font-600 text-bright">{fmtCurrency(estimatedCost)}</p>
              </div>
            )}
            <div className="flex justify-between items-center">
              <p className="font-mono text-[10px] text-muted tracking-widest">PLATFORM FEE</p>
              <p className="font-mono text-text">{fmtCurrency(0.49)}</p>
            </div>
            <div className="border-t border-edge pt-2.5 flex justify-between items-center">
              <p className="font-mono text-[10px] text-muted tracking-widest">AVAILABLE CASH</p>
              <p className={`font-mono font-600 ${estimatedCost > user.cashBalance ? "text-bear glow-bear" : "text-bull"}`}>
                {fmtCurrency(user.cashBalance)}
              </p>
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!qtyNum}
            className={`relative w-full cursor-pointer group disabled:opacity-40`}
          >
            <div className={`absolute inset-0 border transition-all ${isBuy ? "border-bull/50 bg-bull/10 group-hover:bg-bull/20" : "border-bear/50 bg-bear/10 group-hover:bg-bear/20"}`} />
            <div className={`absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 ${isBuy ? "border-bull" : "border-bear"}`} />
            <div className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 ${isBuy ? "border-bull" : "border-bear"}`} />
            <div className={`relative py-4 font-display font-700 tracking-[0.25em] text-sm ${isBuy ? "text-bull glow-bull" : "text-bear glow-bear"}`}>
              {isBuy ? "SUBMIT BUY ORDER" : "SUBMIT SELL ORDER"}
              {qtyNum > 0 && ` · ${fmtCurrency(estimatedCost)}`}
            </div>
          </button>

          <p className="text-center font-mono text-[10px] text-dim tracking-wider">
            {orderType === "market" ? "MARKET ORDER — executes at best available price" : "LIMIT ORDER — executes at your price or better"}
          </p>
        </div>
      </div>
    </div>
  );
}
