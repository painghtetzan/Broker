import { useEffect, useState } from "react";
import { User, Order, WatchlistFolder, REAL_USER, DEMO_USER, INITIAL_ORDERS, INITIAL_WATCHLISTS } from "./data/mockData";

import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import AccountSelectionPage from "./pages/AccountSelectionPage";
import Layout from "./components/Layout";
import AccountPage from "./pages/AccountPage";
import ExecutionHistoryPage from "./pages/ExecutionHistoryPage";
import MarketPage from "./pages/MarketPage";
import TickerDetailPage from "./pages/TickerDetailPage";
import ExecutionPage from "./pages/ExecutionPage";
import OrderPage from "./pages/OrderPage";
import WatchlistPage from "./pages/WatchlistPage";
import NewsPage from "./pages/NewsPage";
import  "./services/websocket"
import  {PriceController} from "./controllers/priceController"
import { TICKERS } from "@/data/mockData"
export type MainPage = "account" | "market" | "orders" | "watchlist" | "news";
export type SubPage = "ticker-detail" | "execution" | "execution-history";

export interface NavState {
  mainPage: MainPage;
  subPage: SubPage | null;
  selectedTickerId: string | null;
  selectedHoldingId: string | null;
}

export interface NavActions {
  goToMain: (page: MainPage) => void;
  goToTickerDetail: (tickerId: string) => void;
  goToExecution: (tickerId: string) => void;
  goToExecutionHistory: (holdingId: string) => void;
  goBack: () => void;
  placeOrder: (order: Omit<Order, "id" | "createdAt">) => void;
  cancelOrder: (orderId: string) => void;
  updateWatchlists: (wl: WatchlistFolder[]) => void;
  logout: () => void;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<"login" | "signup">("login");
  const [nav, setNav] = useState<NavState>({
    mainPage: "account",
    subPage: null,
    selectedTickerId: null,
    selectedHoldingId: null,
  });
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [watchlists, setWatchlists] = useState<WatchlistFolder[]>(INITIAL_WATCHLISTS);
  const [toast, setToast] = useState<string | null>(null);
  
  
  
  



  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const actions: NavActions = {
    goToMain: (page) =>
      setNav({ mainPage: page, subPage: null, selectedTickerId: null, selectedHoldingId: null }),
    goToTickerDetail: (tickerId) =>
      setNav((n) => ({ ...n, subPage: "ticker-detail", selectedTickerId: tickerId })),
    goToExecution: (tickerId) =>
      setNav((n) => ({ ...n, subPage: "execution", selectedTickerId: tickerId })),
    goToExecutionHistory: (holdingId) =>
      setNav((n) => ({ ...n, subPage: "execution-history", selectedHoldingId: holdingId })),
    goBack: () => {
      setNav((n) => {
        if (n.subPage === "execution") return { ...n, subPage: "ticker-detail" };
        return { ...n, subPage: null, selectedTickerId: null, selectedHoldingId: null };
      });
    },
    placeOrder: (order) => {
      const newOrder: Order = { ...order, id: `o${Date.now()}`, createdAt: new Date().toISOString() };
      setOrders((prev) => [newOrder, ...prev]);
      showToast(`Order submitted · ${order.side.toUpperCase()} ${order.quantity} ${order.ticker}`);
      setNav((n) => ({ ...n, subPage: "ticker-detail" }));
    },
    cancelOrder: (orderId) => {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: "cancelled" } : o)));
    },
    updateWatchlists: (wl) => setWatchlists(wl),
    logout: () => {
      setUser(null);
      setIsAuthenticated(false);
      setAuthView("login");
      setOrders(INITIAL_ORDERS);
      setWatchlists(INITIAL_WATCHLISTS);
      setNav({ mainPage: "account", subPage: null, selectedTickerId: null, selectedHoldingId: null });
    },
  };

  if (!isAuthenticated) {
    if (authView === "signup") {
      return (
        <SignUpPage
          onSignUp={() => setIsAuthenticated(true)}
          onShowLogin={() => setAuthView("login")}
        />
      );
    }

    return (
      <LoginPage
        onLogin={() => setIsAuthenticated(true)}
        onShowSignUp={() => setAuthView("signup")}
      />
    );
  }

  if (!user) {
    return (
      <AccountSelectionPage
        onSelect={(type) => setUser(type === "real" ? REAL_USER : DEMO_USER)}
        onBackToLogin={() => {
          setIsAuthenticated(false);
          setAuthView("login");
        }}
      />
    );
  }

  const renderContent = () => {
    
    if (nav.subPage === "execution-history") return <ExecutionHistoryPage holdingId={nav.selectedHoldingId!} nav={actions} />;
    if (nav.subPage === "ticker-detail") return <TickerDetailPage tickerId={nav.selectedTickerId!} nav={actions} watchlists={watchlists} />;
    if (nav.subPage === "execution") return <ExecutionPage tickerId={nav.selectedTickerId!} user={user} nav={actions} />;
    switch (nav.mainPage) {
      case "account": return <AccountPage user={user} nav={actions} />;
      case "market": return <MarketPage nav={actions} watchlists={watchlists} />;
      case "orders": return <OrderPage orders={orders} nav={actions} />;
      case "watchlist": return <WatchlistPage watchlists={watchlists} nav={actions} />;
      case "news": return <NewsPage nav={actions} />;
    }
  };

  return (
    <Layout nav={nav} actions={actions} user={user}>
      {renderContent()}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 lg:bottom-8 z-50 bg-panel border border-brand/40 text-brand font-display font-600 text-sm px-5 py-2.5 tracking-wide shadow-[0_0_24px_rgba(0,229,255,0.2)]">
          <span className="glow-brand">{toast}</span>
        </div>
      )}
    </Layout>
  );
}
