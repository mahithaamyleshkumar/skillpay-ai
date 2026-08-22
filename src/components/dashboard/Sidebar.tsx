import {
  LayoutDashboard,
  Sparkles,
  CreditCard,
  Activity,
  History,
  Settings,
  ArrowLeft,
} from "lucide-react";

import { NavLink } from "react-router";

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "AI Services",
    path: "/dashboard/services",
    icon: Sparkles,
  },
  {
    name: "AI History",
    path: "/dashboard/history",
    icon: History,
  },
  {
    name: "Payments",
    path: "/dashboard/payments",
    icon: CreditCard,
  },
  {
    name: "Activity",
    path: "/dashboard/activity",
    icon: Activity,
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    icon: Settings,
  },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-white/10 bg-[#080808] md:block">

      <div className="flex h-full flex-col">

        <div className="flex h-16 items-center border-b border-white/10 px-6">

          <div className="flex items-center gap-3">

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white font-bold text-black">
              S
            </div>

            <span className="font-semibold">
              SkillPay AI
            </span>

          </div>

        </div>

        <nav className="flex-1 space-y-1 p-4">

          <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-zinc-600">
            Workspace
          </p>

          {navigation.map(
            (item) => {
              const Icon =
                item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({
                    isActive,
                  }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-zinc-500 hover:bg-white/5 hover:text-zinc-200"
                    }`
                  }
                >
                  <Icon size={18} />

                  {item.name}
                </NavLink>
              );
            }
          )}

        </nav>

        <div className="border-t border-white/10 p-4">

          <a
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-500 transition hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft size={18} />

            Back to website
          </a>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;