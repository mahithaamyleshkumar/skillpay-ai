import {
  LayoutDashboard,
  Sparkles,
  Bot,
  CreditCard,
  Activity,
  History,
  Settings,
  ArrowLeft,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router";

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
    name: "SkillPay Agent",
    path: "/dashboard/agent",
    icon: Bot,
    badge: "AI",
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
    name: "AI History",
    path: "/dashboard/history",
    icon: History,
  },
];

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-white/10 bg-[#080808] md:block">

      <div className="flex h-full flex-col">

        {/* =================================================
            BRAND
        ================================================= */}

        <div className="flex h-16 items-center border-b border-white/10 px-6">

          <button
            type="button"
            onClick={() =>
              navigate("/dashboard")
            }
            className="flex items-center gap-3"
          >

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white font-bold text-black">
              S
            </div>

            <span className="font-semibold text-white">
              SkillPay AI
            </span>

          </button>

        </div>

        {/* =================================================
            NAVIGATION
        ================================================= */}

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">

          <p className="mb-3 px-3 text-xs font-medium uppercase tracking-wider text-zinc-600">
            Workspace
          </p>

          {navigation.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={
                  item.path ===
                  "/dashboard"
                }
                className={({ isActive }) =>
                  [
                    "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200",
                    isActive
                      ? "bg-white/[0.07] text-white"
                      : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200",
                  ].join(" ")
                }
              >

                {({ isActive }) => (
                  <>

                    <Icon
                      size={17}
                      className={
                        isActive
                          ? "text-violet-400"
                          : "text-zinc-600 group-hover:text-zinc-300"
                      }
                    />

                    <span className="flex-1">
                      {item.name}
                    </span>

                    {item.badge && (
                      <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-violet-300">
                        {item.badge}
                      </span>
                    )}

                  </>
                )}

              </NavLink>
            );
          })}

        </nav>

        {/* =================================================
            BOTTOM NAVIGATION
        ================================================= */}

        <div className="border-t border-white/10 p-4">

          <NavLink
            to="/dashboard/settings"
            className={({ isActive }) =>
              [
                "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition",
                isActive
                  ? "bg-white/[0.07] text-white"
                  : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200",
              ].join(" ")
            }
          >

            <Settings
              size={17}
              className="text-zinc-600 group-hover:text-zinc-300"
            />

            <span>
              Settings
            </span>

          </NavLink>

          <button
            type="button"
            onClick={() =>
              navigate("/")
            }
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-500 transition hover:bg-white/[0.04] hover:text-zinc-200"
          >

            <ArrowLeft size={17} />

            <span>
              Back to Home
            </span>

          </button>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;