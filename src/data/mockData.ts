export type AccountType = "real" | "demo";
export type AssetType = "stock" | "crypto";
export type Side = "buy" | "sell";
export type OrderStatus = "pending" | "filled" | "cancelled";
export type MarketStatus = "regular" | "pre-market" | "after-hours" | "overnight" | "24hr";
export type OrderType = "market" | "limit" | "stop";

export interface User {
  name: string;
  email: string;
  accountType: AccountType;
  cashBalance: number;
  totalValue: number;
  totalReturn: number;
  totalReturnPct: number;
  dayChange: number;
  dayChangePct: number;
}

export interface PortfolioDataPoint {
  date: string;
  value: number;
}

export interface Holding {
  id: string;
  ticker: string;
  name: string;
  type: AssetType;
  shares: number;
  avgCost: number;
  currentPrice: number;
}

export interface Execution {
  id: string;
  ticker: string;
  date: string;
  time: string;
  side: Side;
  orderType: OrderType | "option";
  shares: number;
  fillPrice: number;
  totalAmount: number;
  platformFee: number;
  status: "filled" | "partial";
  orderId: string;
}

export interface Ticker {
  id: string;
  symbol: string;
  name: string;
  type: AssetType;
  price: number;
  change: number;
  changePct: number;
  marketStatus: MarketStatus;
  marketCap: number;
  volume: number;
  avgVolume: number;
  high52w: number;
  low52w: number;
  peRatio?: number;
  eps?: number;
  dividend?: number;
  dividendYield?: number;
  nextEarnings?: string;
  totalShares?: number;
  floatShares?: number;
  turnover: number;
  sector?: string;
  description: string;
}

export interface Order {
  id: string;
  ticker: string;
  name: string;
  side: Side;
  orderType: OrderType;
  limitPrice?: number;
  quantity: number;
  filledQuantity: number;
  avgFillPrice?: number;
  totalValue: number;
  status: OrderStatus;
  createdAt: string;
  assetType: AssetType;
}

export interface WatchlistFolder {
  id: string;
  name: string;
  tickers: string[];
}

export interface EarningsEvent {
  id: string;
  ticker: string;
  name: string;
  date: string;
  time: "before-open" | "after-close" | "during-market";
  epsEstimate: number;
  revenueEstimateBn: number;
  quarter: string;
  marketCapBn: number;
}

export interface DividendEvent {
  id: string;
  ticker: string;
  name: string;
  exDate: string;
  payDate: string;
  amount: number;
  yieldPct: number;
  frequency: "quarterly" | "monthly" | "annual";
}

export interface IPOEvent {
  id: string;
  name: string;
  ticker: string;
  sector: string;
  priceRangeLow: number;
  priceRangeHigh: number;
  sharesMn: number;
  date: string;
  status: "upcoming" | "priced" | "trading";
  exchange: string;
  description: string;
}

function genPortfolio(): PortfolioDataPoint[] {
  const result: PortfolioDataPoint[] = [];
  const base = new Date("2026-08-28");
  for (let i = 90; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(d.getDate() - i);
    const t = (90 - i) / 90;
    const value =
      80000 +
      t * 14500 +
      Math.sin(t * 12) * 1800 +
      Math.cos(t * 7) * 900 +
      Math.sin(t * 3.5) * 2200;
    result.push({ date: d.toISOString().split("T")[0], value: Math.round(value) });
  }
  return result;
}

function genTickerHistory(
  basePrice: number,
  volatility: number,
  seed: number,
  points = 90
): { date: string; price: number }[] {
  const result = [];
  const base = new Date("2026-08-28");
  for (let i = points; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(d.getDate() - i);
    const t = (points - i) / points;
    const price =
      basePrice +
      Math.sin(t * 8 + seed) * volatility +
      Math.cos(t * 15 + seed * 2) * (volatility * 0.4) +
      t * (basePrice * 0.06);
    result.push({ date: d.toISOString().split("T")[0], price: Math.round(price * 100) / 100 });
  }
  return result;
}

export const PORTFOLIO_HISTORY = genPortfolio();

export const TICKERS: Ticker[] = [
  {
    id: "aapl", symbol: "AAPL", name: "Apple Inc.", type: "stock",
    price: 189.43, change: 2.31, changePct: 1.23, marketStatus: "regular",
    marketCap: 2940000000000, volume: 52400000, avgVolume: 61200000,
    high52w: 199.62, low52w: 142.11, peRatio: 31.2, eps: 6.07,
    dividend: 0.96, dividendYield: 0.51, nextEarnings: "2026-10-30",
    totalShares: 15500000000, floatShares: 15420000000, turnover: 9900000000,
    sector: "Technology",
    description: "Apple designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.",
  },
  // {
  //   id: "tsla", symbol: "TSLA", name: "Tesla Inc.", type: "stock",
  //   price: 342.18, change: -10.12, changePct: -2.87, marketStatus: "regular",
  //   marketCap: 1090000000000, volume: 98700000, avgVolume: 112000000,
  //   high52w: 414.50, low52w: 138.80, peRatio: 78.4, eps: 4.36,
  //   dividend: 0, dividendYield: 0, nextEarnings: "2026-10-16",
  //   totalShares: 3185000000, floatShares: 3140000000, turnover: 33700000000,
  //   sector: "Consumer Discretionary",
  //   description: "Tesla designs, develops, manufactures, and sells electric vehicles and energy generation and storage systems.",
  // },
  {
    id: "nvda", symbol: "NVDA", name: "NVIDIA Corp", type: "stock",
    price: 875.32, change: 28.93, changePct: 3.41, marketStatus: "pre-market",
    marketCap: 2150000000000, volume: 43200000, avgVolume: 48100000,
    high52w: 974.00, low52w: 404.56, peRatio: 68.9, eps: 12.70,
    dividend: 0.04, dividendYield: 0.005, nextEarnings: "2026-11-20",
    totalShares: 2460000000, floatShares: 2440000000, turnover: 37800000000,
    sector: "Technology",
    description: "NVIDIA provides graphics, compute and networking solutions powering AI, gaming, and data center applications.",
  },
  // {
  //   id: "amzn", symbol: "AMZN", name: "Amazon.com", type: "stock",
  //   price: 198.12, change: 1.71, changePct: 0.87, marketStatus: "after-hours",
  //   marketCap: 2080000000000, volume: 37800000, avgVolume: 41200000,
  //   high52w: 225.80, low52w: 151.23, peRatio: 44.2, eps: 4.48,
  //   dividend: 0, dividendYield: 0, nextEarnings: "2026-10-24",
  //   totalShares: 10500000000, floatShares: 10420000000, turnover: 7490000000,
  //   sector: "Consumer Discretionary",
  //   description: "Amazon engages in retail, cloud computing, digital streaming, and artificial intelligence services worldwide.",
  // },
  // {
  //   id: "msft", symbol: "MSFT", name: "Microsoft Corp", type: "stock",
  //   price: 421.73, change: -1.83, changePct: -0.43, marketStatus: "regular",
  //   marketCap: 3130000000000, volume: 22100000, avgVolume: 26800000,
  //   high52w: 468.35, low52w: 321.05, peRatio: 35.6, eps: 11.84,
  //   dividend: 3.00, dividendYield: 0.71, nextEarnings: "2026-10-29",
  //   totalShares: 7430000000, floatShares: 7400000000, turnover: 9310000000,
  //   sector: "Technology",
  //   description: "Microsoft develops and supports software, services, devices, and solutions for individuals and businesses globally.",
  // },
  // {
  //   id: "meta", symbol: "META", name: "Meta Platforms", type: "stock",
  //   price: 512.87, change: 10.82, changePct: 2.15, marketStatus: "overnight",
  //   marketCap: 1310000000000, volume: 16800000, avgVolume: 19200000,
  //   high52w: 589.40, low52w: 274.38, peRatio: 26.4, eps: 19.43,
  //   dividend: 0, dividendYield: 0, nextEarnings: "2026-10-30",
  //   totalShares: 2560000000, floatShares: 2530000000, turnover: 8610000000,
  //   sector: "Communication Services",
  //   description: "Meta Platforms develops products enabling people to connect and share through social media, messaging, and virtual reality.",
  // },
  // {
  //   id: "googl", symbol: "GOOGL", name: "Alphabet Inc.", type: "stock",
  //   price: 178.91, change: -0.50, changePct: -0.28, marketStatus: "regular",
  //   marketCap: 2210000000000, volume: 31200000, avgVolume: 35600000,
  //   high52w: 207.05, low52w: 130.62, peRatio: 24.8, eps: 7.21,
  //   dividend: 0.80, dividendYield: 0.45, nextEarnings: "2026-10-28",
  //   totalShares: 12300000000, floatShares: 12200000000, turnover: 5580000000,
  //   sector: "Communication Services",
  //   description: "Alphabet provides search, advertising, cloud computing, software, and hardware products and services worldwide.",
  // },
  // {
  //   id: "jpm", symbol: "JPM", name: "JPMorgan Chase", type: "stock",
  //   price: 214.56, change: 1.99, changePct: 0.93, marketStatus: "24hr",
  //   marketCap: 612000000000, volume: 11200000, avgVolume: 13400000,
  //   high52w: 242.00, low52w: 171.31, peRatio: 12.4, eps: 17.30,
  //   dividend: 5.00, dividendYield: 2.33, nextEarnings: "2026-10-11",
  //   totalShares: 2850000000, floatShares: 2830000000, turnover: 2400000000,
  //   sector: "Financials",
  //   description: "JPMorgan Chase operates as a global financial services firm across investment banking, financial services, and asset management.",
  // },
  {
    id: "btc", symbol: "BTC", name: "Bitcoin", type: "crypto",
    price: 67234, change: 1583, changePct: 2.41, marketStatus: "24hr",
    marketCap: 1323000000000, volume: 28400000000, avgVolume: 31200000000,
    high52w: 73750, low52w: 38500, turnover: 28400000000,
    description: "Bitcoin is a decentralized digital currency operating on a peer-to-peer network without a central bank or administrator.",
  },
  {
    id: "eth", symbol: "ETH", name: "Ethereum", type: "crypto",
    price: 3487, change: 105, changePct: 3.12, marketStatus: "24hr",
    marketCap: 419000000000, volume: 14200000000, avgVolume: 16800000000,
    high52w: 4095, low52w: 1518, turnover: 14200000000,
    description: "Ethereum is a decentralized, open-source blockchain with smart contract functionality.",
  },
  {
    id: "sol", symbol: "SOL", name: "Solana", type: "crypto",
    price: 178.43, change: -3.40, changePct: -1.87, marketStatus: "24hr",
    marketCap: 82000000000, volume: 3200000000, avgVolume: 3800000000,
    high52w: 259.96, low52w: 59.78, turnover: 3200000000,
    description: "Solana is a high-performance blockchain designed for decentralized applications and crypto projects that scale.",
  },
  {
    id: "bnb", symbol: "BNB", name: "BNB", type: "crypto",
    price: 612.18, change: 7.43, changePct: 1.23, marketStatus: "24hr",
    marketCap: 89000000000, volume: 1800000000, avgVolume: 2100000000,
    high52w: 793.35, low52w: 198.57, turnover: 1800000000,
    description: "BNB is the native token of the BNB Chain ecosystem powering the Binance exchange and decentralized ecosystem.",
  },
  {
    id: "doge", symbol: "DOGE", name: "Dogecoin", type: "crypto",
    price: 0.1843, change: 0.0099, changePct: 5.67, marketStatus: "24hr",
    marketCap: 27000000000, volume: 2100000000, avgVolume: 1900000000,
    high52w: 0.4672, low52w: 0.0651, turnover: 2100000000,
    description: "Dogecoin is a cryptocurrency that started as a meme and grew into a widely recognized digital currency community.",
  },
  {
    id: "ada", symbol: "ADA", name: "Cardano", type: "crypto",
    price: 0.6234, change: -0.015, changePct: -2.34, marketStatus: "24hr",
    marketCap: 22000000000, volume: 680000000, avgVolume: 820000000,
    high52w: 1.0732, low52w: 0.2447, turnover: 680000000,
    description: "Cardano is a proof-of-stake blockchain platform designed for financial applications used by individuals, organisations, and governments.",
  },
];

export const TICKER_HISTORY: Record<string, { date: string; price: number }[]> = {
  aapl: genTickerHistory(175, 12, 1),
  tsla: genTickerHistory(310, 35, 2),
  nvda: genTickerHistory(790, 65, 3),
  amzn: genTickerHistory(182, 15, 4),
  msft: genTickerHistory(395, 22, 5),
  meta: genTickerHistory(470, 32, 6),
  googl: genTickerHistory(162, 14, 7),
  jpm: genTickerHistory(196, 16, 8),
  btc: genTickerHistory(58000, 6000, 9),
  eth: genTickerHistory(3100, 350, 10),
  sol: genTickerHistory(155, 25, 11),
  bnb: genTickerHistory(560, 55, 12),
  doge: genTickerHistory(0.15, 0.03, 13),
  ada: genTickerHistory(0.55, 0.08, 14),
};

export const HOLDINGS: Holding[] = [
  { id: "aapl", ticker: "AAPL", name: "Apple Inc.", type: "stock", shares: 50, avgCost: 165.20, currentPrice: 189.43 },
  { id: "nvda", ticker: "NVDA", name: "NVIDIA Corp", type: "stock", shares: 20, avgCost: 680.00, currentPrice: 875.32 },
  { id: "btc", ticker: "BTC", name: "Bitcoin", type: "crypto", shares: 0.25, avgCost: 58000, currentPrice: 67234 },
  { id: "tsla", ticker: "TSLA", name: "Tesla Inc.", type: "stock", shares: 15, avgCost: 280.00, currentPrice: 342.18 },
];

export const EXECUTIONS: Record<string, Execution[]> = {
  aapl: [
    { id: "e1", ticker: "AAPL", date: "2026-08-15", time: "14:32:17", side: "buy", orderType: "market", shares: 20, fillPrice: 172.43, totalAmount: 3448.60, platformFee: 0.49, status: "filled", orderId: "ORD-2489" },
    { id: "e2", ticker: "AAPL", date: "2026-07-22", time: "09:51:43", side: "buy", orderType: "limit", shares: 15, fillPrice: 168.90, totalAmount: 2533.50, platformFee: 0.49, status: "filled", orderId: "ORD-2341" },
    { id: "e3", ticker: "AAPL", date: "2026-06-30", time: "11:14:08", side: "buy", orderType: "market", shares: 10, fillPrice: 162.15, totalAmount: 1621.50, platformFee: 0.49, status: "filled", orderId: "ORD-2108" },
    { id: "e4", ticker: "AAPL", date: "2026-06-05", time: "15:43:22", side: "sell", orderType: "limit", shares: 5, fillPrice: 185.20, totalAmount: 926.00, platformFee: 0.49, status: "filled", orderId: "ORD-1987" },
    { id: "e5", ticker: "AAPL", date: "2026-05-14", time: "10:02:55", side: "buy", orderType: "market", shares: 10, fillPrice: 158.70, totalAmount: 1587.00, platformFee: 0.49, status: "filled", orderId: "ORD-1745" },
  ],
  nvda: [
    { id: "e6", ticker: "NVDA", date: "2026-07-28", time: "10:15:33", side: "buy", orderType: "market", shares: 10, fillPrice: 680.00, totalAmount: 6800.00, platformFee: 0.99, status: "filled", orderId: "ORD-2298" },
    { id: "e7", ticker: "NVDA", date: "2026-07-01", time: "14:28:11", side: "buy", orderType: "limit", shares: 10, fillPrice: 680.00, totalAmount: 6800.00, platformFee: 0.99, status: "filled", orderId: "ORD-2115" },
  ],
  btc: [
    { id: "e8", ticker: "BTC", date: "2026-07-10", time: "08:42:19", side: "buy", orderType: "market", shares: 0.25, fillPrice: 58000, totalAmount: 14500.00, platformFee: 2.49, status: "filled", orderId: "ORD-2187" },
  ],
  tsla: [
    { id: "e9", ticker: "TSLA", date: "2026-08-01", time: "09:35:44", side: "buy", orderType: "market", shares: 15, fillPrice: 280.00, totalAmount: 4200.00, platformFee: 0.49, status: "filled", orderId: "ORD-2388" },
  ],
};

export const INITIAL_ORDERS: Order[] = [
  { id: "o1", ticker: "AMZN", name: "Amazon.com", side: "buy", orderType: "limit", limitPrice: 195.00, quantity: 10, filledQuantity: 0, totalValue: 1950.00, status: "pending", createdAt: "2026-08-27T14:23:00Z", assetType: "stock" },
  { id: "o2", ticker: "ETH", name: "Ethereum", side: "buy", orderType: "limit", limitPrice: 3200, quantity: 0.5, filledQuantity: 0, totalValue: 1600.00, status: "pending", createdAt: "2026-08-26T10:15:00Z", assetType: "crypto" },
  { id: "o3", ticker: "AAPL", name: "Apple Inc.", side: "buy", orderType: "market", quantity: 20, filledQuantity: 20, avgFillPrice: 172.43, totalValue: 3448.60, status: "filled", createdAt: "2026-08-15T14:32:00Z", assetType: "stock" },
  { id: "o4", ticker: "NVDA", name: "NVIDIA Corp", side: "buy", orderType: "limit", limitPrice: 680, quantity: 10, filledQuantity: 10, avgFillPrice: 680.00, totalValue: 6800.00, status: "filled", createdAt: "2026-07-28T10:15:00Z", assetType: "stock" },
  { id: "o5", ticker: "BTC", name: "Bitcoin", side: "buy", orderType: "market", quantity: 0.25, filledQuantity: 0.25, avgFillPrice: 58000, totalValue: 14500.00, status: "filled", createdAt: "2026-07-10T08:42:00Z", assetType: "crypto" },
  { id: "o6", ticker: "TSLA", name: "Tesla Inc.", side: "buy", orderType: "market", quantity: 15, filledQuantity: 15, avgFillPrice: 280.00, totalValue: 4200.00, status: "filled", createdAt: "2026-08-01T09:35:00Z", assetType: "stock" },
  { id: "o7", ticker: "META", name: "Meta Platforms", side: "buy", orderType: "limit", limitPrice: 490, quantity: 5, filledQuantity: 0, totalValue: 2450.00, status: "cancelled", createdAt: "2026-08-10T11:20:00Z", assetType: "stock" },
];

export const INITIAL_WATCHLISTS: WatchlistFolder[] = [
  { id: "w1", name: "Tech Giants", tickers: ["aapl", "msft", "googl", "meta", "nvda"] },
  { id: "w2", name: "EV Sector", tickers: ["tsla"] },
  { id: "w3", name: "Crypto Core", tickers: ["btc", "eth", "sol"] },
];

export const EARNINGS_EVENTS: EarningsEvent[] = [
  { id: "earn1", ticker: "NVDA", name: "NVIDIA Corp", date: "2026-09-20", time: "after-close", epsEstimate: 0.67, revenueEstimateBn: 28.6, quarter: "Q2 FY2027", marketCapBn: 2150 },
  { id: "earn2", ticker: "TSLA", name: "Tesla Inc.", date: "2026-10-16", time: "after-close", epsEstimate: 0.84, revenueEstimateBn: 26.8, quarter: "Q3 FY2026", marketCapBn: 1090 },
  { id: "earn3", ticker: "AMZN", name: "Amazon.com", date: "2026-10-24", time: "after-close", epsEstimate: 1.35, revenueEstimateBn: 157.2, quarter: "Q3 FY2026", marketCapBn: 2080 },
  { id: "earn4", ticker: "GOOGL", name: "Alphabet Inc.", date: "2026-10-28", time: "after-close", epsEstimate: 2.04, revenueEstimateBn: 88.3, quarter: "Q3 FY2026", marketCapBn: 2210 },
  { id: "earn5", ticker: "MSFT", name: "Microsoft Corp", date: "2026-10-29", time: "after-close", epsEstimate: 3.12, revenueEstimateBn: 69.8, quarter: "Q1 FY2027", marketCapBn: 3130 },
  { id: "earn6", ticker: "AAPL", name: "Apple Inc.", date: "2026-10-30", time: "after-close", epsEstimate: 1.61, revenueEstimateBn: 94.5, quarter: "Q4 FY2026", marketCapBn: 2940 },
  { id: "earn7", ticker: "META", name: "Meta Platforms", date: "2026-10-30", time: "after-close", epsEstimate: 5.68, revenueEstimateBn: 42.3, quarter: "Q3 FY2026", marketCapBn: 1310 },
  { id: "earn8", ticker: "JPM", name: "JPMorgan Chase", date: "2026-10-11", time: "before-open", epsEstimate: 4.38, revenueEstimateBn: 43.1, quarter: "Q3 FY2026", marketCapBn: 612 },
];

export const DIVIDEND_EVENTS: DividendEvent[] = [
  { id: "div1", ticker: "AAPL", name: "Apple Inc.", exDate: "2026-09-08", payDate: "2026-09-15", amount: 0.25, yieldPct: 0.51, frequency: "quarterly" },
  { id: "div2", ticker: "MSFT", name: "Microsoft Corp", exDate: "2026-09-17", payDate: "2026-09-11", amount: 0.75, yieldPct: 0.71, frequency: "quarterly" },
  { id: "div3", ticker: "JPM", name: "JPMorgan Chase", exDate: "2026-10-03", payDate: "2026-10-31", amount: 1.25, yieldPct: 2.33, frequency: "quarterly" },
  { id: "div4", ticker: "GOOGL", name: "Alphabet Inc.", exDate: "2026-09-08", payDate: "2026-09-30", amount: 0.20, yieldPct: 0.45, frequency: "quarterly" },
  { id: "div5", ticker: "JNJ", name: "Johnson & Johnson", exDate: "2026-09-15", payDate: "2026-09-30", amount: 1.24, yieldPct: 3.14, frequency: "quarterly" },
  { id: "div6", ticker: "KO", name: "Coca-Cola Co.", exDate: "2026-09-12", payDate: "2026-10-01", amount: 0.485, yieldPct: 2.98, frequency: "quarterly" },
];

export const IPO_EVENTS: IPOEvent[] = [
  {
    id: "ipo1", name: "Anthropic", ticker: "ANTH", sector: "Artificial Intelligence",
    priceRangeLow: 28, priceRangeHigh: 32, sharesMn: 45, date: "2026-09-15",
    status: "upcoming", exchange: "NASDAQ",
    description: "Leading AI safety company developing Claude AI models, seeking $1.4B at valuation of ~$28B.",
  },
  {
    id: "ipo2", name: "SpaceX Starlink", ticker: "STLK", sector: "Aerospace & Defense",
    priceRangeLow: 85, priceRangeHigh: 95, sharesMn: 120, date: "2026-09-22",
    status: "upcoming", exchange: "NYSE",
    description: "Starlink satellite internet division of SpaceX targeting $10.2B raise at ~$148B valuation.",
  },
  {
    id: "ipo3", name: "Stripe Inc.", ticker: "STRP", sector: "Fintech",
    priceRangeLow: 42, priceRangeHigh: 48, sharesMn: 88, date: "2026-08-20",
    status: "trading", exchange: "NYSE",
    description: "Global payments platform serving millions of businesses. Priced at $45, currently trading +18%.",
  },
  {
    id: "ipo4", name: "Databricks", ticker: "DBR", sector: "Enterprise Software",
    priceRangeLow: 32, priceRangeHigh: 38, sharesMn: 65, date: "2026-08-28",
    status: "priced", exchange: "NASDAQ",
    description: "Unified data analytics platform powering AI workloads. Priced at $36, begins trading tomorrow.",
  },
  {
    id: "ipo5", name: "Waymo LLC", ticker: "WAYMO", sector: "Autonomous Vehicles",
    priceRangeLow: 18, priceRangeHigh: 22, sharesMn: 200, date: "2026-10-08",
    status: "upcoming", exchange: "NASDAQ",
    description: "Google Alphabet spin-off Waymo autonomous taxi service targeting $4B raise at ~$43B valuation.",
  },
];

export const REAL_USER: User = {
  name: "Alex Chen",
  email: "alex.chen@email.com",
  accountType: "real",
  cashBalance: 18432.60,
  totalValue: 94297.10,
  totalReturn: 14297.10,
  totalReturnPct: 17.88,
  dayChange: 1243.82,
  dayChangePct: 1.34,
};

export const DEMO_USER: User = {
  name: "Demo User",
  email: "demo@apextrader.com",
  accountType: "demo",
  cashBalance: 50000.00,
  totalValue: 100000.00,
  totalReturn: 0,
  totalReturnPct: 0,
  dayChange: 0,
  dayChangePct: 0,
};

export function fmtCurrency(value: number, compact = false): string {
  if (compact) {
    if (Math.abs(value) >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (Math.abs(value) >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (Math.abs(value) >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    if (Math.abs(value) >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
  }
  if (Math.abs(value) < 1 && value !== 0) return `$${value.toFixed(4)}`;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export function fmtNumber(value: number, compact = false): string {
  if (compact) {
    if (Math.abs(value) >= 1e12) return `${(value / 1e12).toFixed(2)}T`;
    if (Math.abs(value) >= 1e9) return `${(value / 1e9).toFixed(2)}B`;
    if (Math.abs(value) >= 1e6) return `${(value / 1e6).toFixed(2)}M`;
    if (Math.abs(value) >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
  }
  return value.toLocaleString();
}

export function fmtDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function daysUntil(isoDate: string): number {
  const now = new Date("2026-09-09");
  const target = new Date(isoDate);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export const tickers = [
    // Stocks
    { symbol: "AAPL", name: "Apple Inc." },
    { symbol: "NVDA", name: "NVIDIA Corporation" },
    { symbol: "MSFT", name: "Microsoft Corporation" },
    { symbol: "TSLA", name: "Tesla, Inc." },
    { symbol: "AMZN", name: "Amazon.com, Inc." },
    { symbol: "GOOGL", name: "Alphabet Inc." },
    { symbol: "META", name: "Meta Platforms, Inc." },
    { symbol: "NFLX", name: "Netflix, Inc." },
    { symbol: "AMD", name: "Advanced Micro Devices, Inc." },
    { symbol: "INTC", name: "Intel Corporation" },
    { symbol: "PLTR", name: "Palantir Technologies Inc." },
    { symbol: "COIN", name: "Coinbase Global, Inc." },
    { symbol: "JPM", name: "JPMorgan Chase & Co." },
    { symbol: "V", name: "Visa Inc." },
    { symbol: "MA", name: "Mastercard Incorporated" },
    { symbol: "DIS", name: "The Walt Disney Company" },
    { symbol: "BA", name: "The Boeing Company" },
    { symbol: "PYPL", name: "PayPal Holdings, Inc." },
    { symbol: "SQ", name: "Block, Inc." },
    { symbol: "ROKU", name: "Roku, Inc." },
    { symbol: "SHOP", name: "Shopify Inc." },
    { symbol: "SNAP", name: "Snap Inc." },
    { symbol: "UBER", name: "Uber Technologies, Inc." },
    { symbol: "LYFT", name: "Lyft, Inc." },
    { symbol: "ABNB", name: "Airbnb, Inc." },
    { symbol: "DASH", name: "DoorDash, Inc." },
    { symbol: "PINS", name: "Pinterest, Inc." },
    { symbol: "IBM", name: "International Business Machines Corporation" },
    { symbol: "ORCL", name: "Oracle Corporation" },
    { symbol: "CRM", name: "Salesforce, Inc." },
    { symbol: "ADBE", name: "Adobe Inc." },
    { symbol: "QCOM", name: "Qualcomm Incorporated" },
    { symbol: "CSCO", name: "Cisco Systems, Inc." },
    { symbol: "PEP", name: "PepsiCo, Inc." },
    { symbol: "KO", name: "The Coca-Cola Company" },
    { symbol: "WMT", name: "Walmart Inc." },
    { symbol: "T", name: "AT&T Inc." },
    { symbol: "VZ", name: "Verizon Communications Inc." },
    { symbol: "XOM", name: "Exxon Mobil Corporation" },
    { symbol: "CVX", name: "Chevron Corporation" },
    { symbol: "NKE", name: "NIKE, Inc." },
    { symbol: "MCD", name: "McDonald's Corporation" },
    { symbol: "SBUX", name: "Starbucks Corporation" },
    { symbol: "GE", name: "General Electric Company" },
    { symbol: "CAT", name: "Caterpillar Inc." },
    { symbol: "JNJ", name: "Johnson & Johnson" },
    { symbol: "PFE", name: "Pfizer Inc." },
    { symbol: "AXP", name: "American Express Company" },
    { symbol: "SPY", name: "SPDR S&P 500 ETF Trust" },
    { symbol: "QQQ", name: "Invesco QQQ Trust" },

    // Crypto
    { symbol: "BTC", name: "Bitcoin" },
    { symbol: "ETH", name: "Ethereum" },
    { symbol: "SOL", name: "Solana" },
    { symbol: "BNB", name: "BNB" },
    { symbol: "XRP", name: "XRP" },
    { symbol: "ADA", name: "Cardano" },
    { symbol: "DOGE", name: "Dogecoin" },
    { symbol: "AVAX", name: "Avalanche" },
    { symbol: "SHIB", name: "Shiba Inu" },
    { symbol: "DOT", name: "Polkadot" },
    { symbol: "LINK", name: "Chainlink" },
    { symbol: "NEAR", name: "NEAR Protocol" },
    { symbol: "MATIC", name: "Polygon" },
    { symbol: "UNI", name: "Uniswap" },
    { symbol: "LTC", name: "Litecoin" },
    { symbol: "BCH", name: "Bitcoin Cash" },
    { symbol: "APT", name: "Aptos" },
    { symbol: "ICP", name: "Internet Computer" },
    { symbol: "SUI", name: "Sui" },
    { symbol: "FET", name: "Fetch.ai" },
    { symbol: "RENDER", name: "Render" },
    { symbol: "IMX", name: "Immutable" },
    { symbol: "ATOM", name: "Cosmos" },
    { symbol: "ETC", name: "Ethereum Classic" },
    { symbol: "FTM", name: "Fantom" },
    { symbol: "XLM", name: "Stellar" },
    { symbol: "GRT", name: "The Graph" },
    { symbol: "INJ", name: "Injective" },
    { symbol: "ARB", name: "Arbitrum" },
    { symbol: "OP", name: "Optimism" },
    { symbol: "LDO", name: "Lido DAO" },
    { symbol: "FIL", name: "Filecoin" },
    { symbol: "HBAR", name: "Hedera" },
    { symbol: "VET", name: "VeChain" },
    { symbol: "MKR", name: "Maker" },
    { symbol: "AAVE", name: "Aave" },
    { symbol: "ALGO", name: "Algorand" },
    { symbol: "SNX", name: "Synthetix" },
    { symbol: "THETA", name: "Theta Network" },
    { symbol: "EGLD", name: "MultiversX" },
    { symbol: "AXS", name: "Axie Infinity" },
    { symbol: "SAND", name: "The Sandbox" },
]

