import { NavState, NavActions } from "../App";
import { User } from "../data/mockData";
import BottomNav from "./BottomNav";
import Sidebar from "./Sidebar";

interface Props {
  nav: NavState;
  actions: NavActions;
  user: User;
  children: React.ReactNode;
}

export default function Layout({ nav, actions, user, children }: Props) {
  return (
    <div className="flex h-full bg-surface text-text font-sans overflow-hidden">
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar nav={nav} actions={actions} user={user} />
      </div>
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto pb-16 lg:pb-0">{children}</div>
        <div className="lg:hidden flex-shrink-0">
          <BottomNav nav={nav} actions={actions} />
        </div>
      </main>
    </div>
  );
}
