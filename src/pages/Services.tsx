import {
  ArrowUpRight,
  BarChart3,
  Lightbulb,
  Globe,
  Share2,
  Sparkles,
} from "lucide-react";

import { useNavigate } from "react-router";

const services = [
  {
    icon: BarChart3,

    title: "Marketing Strategy",

    description:
      "Generate a practical AI-powered marketing strategy for your product, startup, or business.",

    price: "0.01 USDC",

    status: "LIVE",

    path:
      "/dashboard/services/marketing",
  },

  {
    icon: Lightbulb,

    title: "Business Ideas",

    description:
      "Discover and evaluate business opportunities using AI-powered analysis.",

    price: "0.01 USDC",

    status: "LIVE",

    path:
      "/dashboard/services/business",
  },

  {
    icon: Globe,

    title: "Website Blueprint",

    description:
      "Turn your idea into a complete website structure, feature plan, and launch strategy.",

    price: "0.01 USDC",
    status: "LIVE",
    path: "/dashboard/services/website",
  },

  {
    icon: Share2,

    title: "Social Content",

    description:
      "Generate engaging social media content tailored to your target audience.",

    price: "0.01 USDC",

    status: "LIVE",

    path:
      "/dashboard/services/social",
  },
];

export default function Services() {
  const navigate =
    useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] px-6 py-10 text-white md:px-10">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-10">

          <div className="mb-4 flex items-center gap-2 text-sm text-violet-400">

            <Sparkles size={16} />

            <span>
              SkillPay AI Services
            </span>

          </div>

          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">

            AI services,

            <span className="text-zinc-500">
              {" "}pay only when you use them.
            </span>

          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-500">

            Access powerful AI capabilities through
            a simple pay-per-use model powered by
            x402 and Algorand.

          </p>

        </div>

        {/* PAYMENT INFO */}

        <div className="mb-8 rounded-2xl border border-violet-500/20 bg-violet-500/[0.05] p-5">

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <div>

              <p className="text-sm font-medium text-violet-300">

                Autonomous AI Commerce

              </p>

              <p className="mt-1 text-sm text-zinc-500">

                No subscriptions. Pay only for
                the AI service you actually use.

              </p>

            </div>

            <div className="flex items-center gap-2">

              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-400">
                x402
              </span>

              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-400">
                Algorand
              </span>

              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-400">
                USDC
              </span>

            </div>

          </div>

        </div>

        {/* SERVICES */}

        <div>

          <div className="mb-5 flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Available services
            </h2>

            <span className="text-xs uppercase tracking-wider text-zinc-600">
              Pay per use
            </span>

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {services.map(
              (service) => {

                const Icon =
                  service.icon;

                const isLive =
                  service.status ===
                  "LIVE";

                return (
                  <div
                    key={
                      service.title
                    }
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-200 hover:border-white/20 hover:bg-white/[0.04]"
                  >

                    {/* TOP */}

                    <div className="flex items-start justify-between">

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">

                        <Icon size={21} />

                      </div>

                      <span
                        className={
                          isLive
                            ? "rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-medium tracking-wider text-emerald-400"
                            : "rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium tracking-wider text-zinc-500"
                        }
                      >
                        {service.status}
                      </span>

                    </div>

                    {/* CONTENT */}

                    <h3 className="mt-6 text-xl font-semibold">

                      {service.title}

                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-zinc-500">

                      {service.description}

                    </p>

                    {/* BOTTOM */}

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

                      <div>

                        <p className="text-[10px] uppercase tracking-wider text-zinc-600">
                          Price
                        </p>

                        <p className="mt-1 text-sm font-medium text-zinc-300">

                          {service.price}

                        </p>

                      </div>

                      {isLive ? (

                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              service.path
                            )
                          }
                          className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200"
                        >

                          Open service

                          <ArrowUpRight
                            size={16}
                          />

                        </button>

                      ) : (

                        <button
                          type="button"
                          disabled
                          className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-zinc-600"
                        >
                          Coming soon
                        </button>

                      )}

                    </div>

                  </div>
                );
              }
            )}

          </div>

        </div>

        {/* FOOTER */}

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

            <div>

              <p className="text-sm font-medium text-zinc-300">
                How payment works
              </p>

              <p className="mt-1 text-sm text-zinc-600">
                Request → 402 Payment Required →
                Wallet approval → Payment verification
                → AI response
              </p>

            </div>

            <div className="text-xs text-zinc-600">
              Algorand TestNet
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}