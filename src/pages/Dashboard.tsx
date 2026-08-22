import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  ExternalLink,
  Globe,
  Lightbulb,
  Loader2,
  RefreshCw,
  Share2,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router";

const API_BASE =
  "http://localhost:4021";

const services = [
  {
    icon: BarChart3,
    title: "Marketing Strategy",
    description:
      "Build a practical AI-powered strategy for your product or business.",
    path: "/dashboard/services/marketing",
    status: "LIVE",
  },

  {
    icon: Lightbulb,
    title: "Business Ideas",
    description:
      "Discover and evaluate new business opportunities with AI.",
    path: "/dashboard/services/business",
    status: "LIVE",
  },

  {
    icon: Globe,
    title: "Website Blueprint",
    description:
      "Turn an idea into a complete website structure and launch plan.",
    path: "/dashboard/services/website",
    status: "LIVE",
  },

  {
    icon: Share2,
    title: "Social Content",
    description:
      "Create engaging social content tailored to your audience.",
    path: "/dashboard/services/social",
    status: "LIVE",
  },
];

interface Transaction {
  id: string | null;
  sender: string | null;
  receiver: string | null;
  assetId: string;
  amount: number;
  confirmedRound: number | null;
  timestamp: string | null;
  fee: number;
  type: string;
  explorerUrl: string | null;
}

interface ActivityResponse {
  success: boolean;
  totalTransactions?: number;
  successfulTransactions?: number;
  totalVolume?: number;
  averagePayment?: number;
  transactions?: Transaction[];
}

function Dashboard() {
  const navigate = useNavigate();

  const [activity, setActivity] =
    useState<ActivityResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadActivity =
    useCallback(
      async () => {
        try {
          setError("");

          const response =
            await fetch(
              `${API_BASE}/api/activity?limit=50`
            );

          const data =
            (await response.json()) as ActivityResponse;

          if (
            !response.ok ||
            !data.success
          ) {
            throw new Error(
              "Unable to load blockchain activity."
            );
          }

          setActivity(data);
        } catch (err) {
          console.error(
            "Dashboard activity error:",
            err
          );

          setError(
            "Blockchain activity is temporarily unavailable."
          );
        } finally {
          setLoading(false);
        }
      },
      []
    );

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  const transactions =
    activity?.transactions ?? [];

  const totalVolume =
    activity?.totalVolume ?? 0;

  const totalTransactions =
    activity?.totalTransactions ?? 0;

  const successfulTransactions =
    activity?.successfulTransactions ?? 0;

  const averagePayment =
    activity?.averagePayment ?? 0;

  const successRate =
    totalTransactions > 0
      ? Math.round(
          (successfulTransactions /
            totalTransactions) *
            100
        )
      : 0;

  const recentTransactions =
    transactions.slice(0, 5);

  const chartData = useMemo(() => {
    const grouped: Record<
      string,
      number
    > = {};

    transactions.forEach((tx) => {
      if (!tx.timestamp) {
        return;
      }

      const date =
        new Date(tx.timestamp);

      const key =
        date.toLocaleDateString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
          }
        );

      grouped[key] =
        (grouped[key] || 0) +
        tx.amount;
    });

    return Object.entries(grouped)
      .slice(-7);
  }, [transactions]);

  const maxChartValue =
    Math.max(
      ...chartData.map(
        ([, value]) => value
      ),
      0.01
    );

  return (
    <div className="min-h-screen bg-[#050505] px-4 py-8 text-white sm:px-6 md:px-10 lg:py-10">

      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">

          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-blue-500/[0.06] blur-3xl" />

          <div className="relative p-6 sm:p-8 lg:p-10">

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

              <div className="max-w-3xl">

                <div className="mb-4 flex items-center gap-2 text-sm text-violet-400">

                  <Sparkles size={16} />

                  <span>
                    SkillPay AI Commerce
                  </span>

                </div>

                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">

                  AI services without
                  subscriptions.

                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 sm:text-base">

                  Discover AI capabilities,
                  pay only when you use them,
                  and settle every payment
                  transparently on Algorand
                  through x402.

                </p>

              </div>

              <div className="flex shrink-0 items-center gap-3">

                <button
                  type="button"
                  onClick={loadActivity}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-400 transition hover:bg-white/[0.07] hover:text-white"
                >

                  <RefreshCw
                    size={15}
                    className={
                      loading
                        ? "animate-spin"
                        : ""
                    }
                  />

                  Refresh

                </button>

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      "/dashboard/services/marketing"
                    )
                  }
                  className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200"
                >

                  Generate AI

                  <ArrowUpRight
                    size={15}
                  />

                </button>

              </div>

            </div>

            {/* STATUS STRIP */}

            <div className="mt-8 flex flex-wrap gap-2">

              <StatusBadge
                icon={
                  <CheckCircle2
                    size={13}
                  />
                }
                label="x402 Active"
              />

              <StatusBadge
                icon={
                  <ShieldCheck
                    size={13}
                  />
                }
                label="Algorand TestNet"
              />

              <StatusBadge
                icon={
                  <Wallet size={13} />
                }
                label="USDC Payments"
              />

              <StatusBadge
                icon={
                  <Zap size={13} />
                }
                label="Pay Per Use"
              />

            </div>

          </div>

        </section>

        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/[0.05] p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {/* =====================================================
            X402 PAYMENT FLOW
        ===================================================== */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-violet-500/20 bg-violet-500/[0.035]">

          <div className="p-5 sm:p-6">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-xs uppercase tracking-wider text-violet-400">
                  Payment protocol
                </p>

                <h2 className="mt-2 text-lg font-semibold">
                  How SkillPay AI works
                </h2>

                <p className="mt-1 max-w-2xl text-xs leading-5 text-zinc-600">

                  Every AI request follows a
                  transparent pay-per-use flow
                  powered by x402, USDC and
                  Algorand.

                </p>

              </div>

              <div className="flex items-center gap-2">

                <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-[10px] text-zinc-500">
                  x402
                </span>

                <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-[10px] text-zinc-500">
                  0.01 USDC
                </span>

              </div>

            </div>

            <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-stretch">

              <FlowStep
                number="01"
                title="Request"
                description="AI service requested"
                icon={
                  <Sparkles
                    size={17}
                  />
                }
              />

              <FlowConnector />

              <FlowStep
                number="02"
                title="402"
                description="Payment Required"
                icon={
                  <ShieldCheck
                    size={17}
                  />
                }
                highlighted
              />

              <FlowConnector />

              <FlowStep
                number="03"
                title="Wallet"
                description="Pera approval"
                icon={
                  <Wallet size={17} />
                }
              />

              <FlowConnector />

              <FlowStep
                number="04"
                title="USDC"
                description="0.01 payment"
                icon={
                  <CircleDollarSign
                    size={17}
                  />
                }
              />

              <FlowConnector />

              <FlowStep
                number="05"
                title="Settlement"
                description="GoPlausible"
                icon={
                  <Zap size={17} />
                }
              />

              <FlowConnector />

              <FlowStep
                number="06"
                title="Algorand"
                description="TestNet confirmation"
                icon={
                  <Activity
                    size={17}
                  />
                }
              />

              <FlowConnector />

              <FlowStep
                number="07"
                title="AI Response"
                description="Service unlocked"
                icon={
                  <CheckCircle2
                    size={17}
                  />
                }
                success
              />

            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4">

              <div className="flex items-center gap-2 text-[10px] text-zinc-600">

                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                Payment verified before AI response

              </div>

              <div className="flex items-center gap-2 text-[10px] text-zinc-600">

                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />

                Algorand TestNet

              </div>

              <div className="flex items-center gap-2 text-[10px] text-zinc-600">

                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />

                USDC ASA 10458941

              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            REAL STATS
        ===================================================== */}

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <MetricCard
            icon={
              <Wallet size={18} />
            }
            label="Total spent"
            value={`${totalVolume.toFixed(
              2
            )} USDC`}
            description="Confirmed blockchain volume"
          />

          <MetricCard
            icon={
              <Activity size={18} />
            }
            label="Transactions"
            value={String(
              totalTransactions
            )}
            description="Real Algorand payments"
          />

          <MetricCard
            icon={
              <CheckCircle2
                size={18}
              />
            }
            label="Success rate"
            value={`${successRate}%`}
            description="Confirmed transactions"
          />

          <MetricCard
            icon={
              <BarChart3 size={18} />
            }
            label="Average payment"
            value={`${averagePayment.toFixed(
              4
            )} USDC`}
            description="Average transaction value"
          />

        </section>

        {/* =====================================================
            ANALYTICS
        ===================================================== */}

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">

          {/* SPENDING CHART */}

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-xs uppercase tracking-wider text-zinc-600">
                  Blockchain analytics
                </p>

                <h2 className="mt-2 text-lg font-semibold">
                  Payment activity
                </h2>

                <p className="mt-1 text-xs text-zinc-600">
                  Real USDC transfers received
                  by SkillPay AI
                </p>

              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-300">

                <BarChart3
                  size={17}
                />

              </div>

            </div>

            <div className="mt-8">

              {loading ? (

                <div className="flex h-44 items-center justify-center">

                  <Loader2
                    size={22}
                    className="animate-spin text-zinc-600"
                  />

                </div>

              ) : chartData.length === 0 ? (

                <EmptyChart />

              ) : (

                <div className="flex h-44 items-end gap-3 sm:gap-5">

                  {chartData.map(
                    ([date, value]) => {

                      const height =
                        Math.max(
                          (value /
                            maxChartValue) *
                            100,
                          8
                        );

                      return (
                        <div
                          key={date}
                          className="flex h-full flex-1 flex-col justify-end"
                        >

                          <div className="mb-2 text-center text-[10px] text-zinc-600">

                            {value.toFixed(
                              2
                            )}

                          </div>

                          <div
                            className="rounded-t-lg bg-violet-500/70 transition hover:bg-violet-400"
                            style={{
                              height: `${height}%`,
                            }}
                          />

                          <div className="mt-3 text-center text-[9px] text-zinc-700">

                            {date}

                          </div>

                        </div>
                      );
                    }
                  )}

                </div>

              )}

            </div>

          </div>

          {/* PAYMENT HEALTH */}

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">

            <p className="text-xs uppercase tracking-wider text-zinc-600">
              Payment infrastructure
            </p>

            <h2 className="mt-2 text-lg font-semibold">
              Commerce health
            </h2>

            <div className="mt-7 space-y-5">

              <HealthRow
                label="x402 protocol"
                value="Operational"
                active
              />

              <HealthRow
                label="Algorand network"
                value="TestNet"
                active
              />

              <HealthRow
                label="USDC asset"
                value="10458941"
                active
              />

              <HealthRow
                label="Settlement"
                value="GoPlausible"
                active
              />

            </div>

            <div className="mt-7 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-4">

              <div className="flex items-center gap-2 text-xs text-emerald-400">

                <span className="h-2 w-2 rounded-full bg-emerald-400" />

                Payment infrastructure operational

              </div>

              <p className="mt-2 text-[11px] leading-5 text-zinc-600">

                Every paid AI request is
                verified before the protected
                service is delivered.

              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            RECENT PAYMENTS
        ===================================================== */}

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02]">

          <div className="flex flex-col gap-3 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div>

              <p className="text-xs uppercase tracking-wider text-zinc-600">
                On-chain ledger
              </p>

              <h2 className="mt-2 text-lg font-semibold">
                Recent payments
              </h2>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/dashboard/payments"
                )
              }
              className="flex w-fit items-center gap-2 text-xs text-zinc-500 transition hover:text-white"
            >

              View all

              <ArrowUpRight
                size={14}
              />

            </button>

          </div>

          {loading ? (

            <div className="flex items-center justify-center p-12">

              <Loader2
                size={22}
                className="animate-spin text-zinc-600"
              />

            </div>

          ) : recentTransactions.length ===
            0 ? (

            <div className="p-10 text-center">

              <Wallet
                size={24}
                className="mx-auto text-zinc-700"
              />

              <p className="mt-3 text-sm text-zinc-500">
                No blockchain payments yet.
              </p>

              <p className="mt-1 text-xs text-zinc-700">

                Your completed x402 payments
                will appear here.

              </p>

            </div>

          ) : (

            <div className="divide-y divide-white/5">

              {recentTransactions.map(
                (transaction) => (

                  <PaymentRow
                    key={
                      transaction.id ??
                      `${transaction.timestamp}-${transaction.amount}`
                    }
                    transaction={
                      transaction
                    }
                  />

                )
              )}

            </div>

          )}

        </section>

        {/* =====================================================
            SERVICES
        ===================================================== */}

        <section className="mt-6">

          <div className="mb-5 flex items-center justify-between">

            <div>

              <p className="text-xs uppercase tracking-wider text-zinc-600">
                AI marketplace
              </p>

              <h2 className="mt-2 text-lg font-semibold">
                AI Services
              </h2>

            </div>

            <span className="text-xs text-zinc-600">
              Pay per use
            </span>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {services.map(
              (service) => {

                const Icon =
                  service.icon;

                const live =
                  service.status ===
                  "LIVE";

                return (
                  <div
                    key={
                      service.title
                    }
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/20 hover:bg-white/[0.04] sm:p-6"
                  >

                    <div className="flex items-start justify-between">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">

                        <Icon
                          size={19}
                        />

                      </div>

                      <span
                        className={
                          live
                            ? "rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-400"
                            : "rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-zinc-600"
                        }
                      >

                        {service.status}

                      </span>

                    </div>

                    <h3 className="mt-6 text-lg font-semibold">

                      {service.title}

                    </h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-500">

                      {
                        service.description
                      }

                    </p>

                    <button
                      type="button"
                      disabled={!live}
                      onClick={() => {

                        if (live) {
                          navigate(
                            service.path
                          );
                        }

                      }}
                      className={
                        live
                          ? "mt-6 flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
                          : "mt-6 cursor-not-allowed rounded-lg border border-white/5 px-4 py-2 text-sm text-zinc-700"
                      }
                    >

                      {live
                        ? "Open service"
                        : "Coming soon"}

                      {live && (
                        <ArrowUpRight
                          size={14}
                        />
                      )}

                    </button>

                  </div>
                );
              }
            )}

          </div>

        </section>

        {/* =====================================================
            AGENT BANNER
        ===================================================== */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-violet-500/20 bg-violet-500/[0.04]">

          <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <div className="flex items-center gap-2 text-sm text-violet-400">

                <Zap size={15} />

                Autonomous Commerce

              </div>

              <h2 className="mt-2 text-xl font-semibold">
                Built for AI agents.
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">

                SkillPay AI exposes paid AI
                capabilities through x402,
                allowing software and AI agents
                to discover, pay for, and consume
                services programmatically.

              </p>

            </div>

            <div className="shrink-0 rounded-xl border border-white/10 bg-black/30 px-5 py-4">

              <div className="flex items-center gap-2 text-xs text-zinc-500">

                <span className="h-2 w-2 rounded-full bg-emerald-400" />

                Live infrastructure

              </div>

              <p className="mt-2 text-xs text-zinc-700">

                x402 · Algorand · USDC

              </p>

            </div>

          </div>

        </section>

      </div>

    </div>
  );
}

/* =====================================================
   PAYMENT FLOW COMPONENTS
===================================================== */

function FlowStep({
  number,
  title,
  description,
  icon,
  highlighted,
  success,
}: {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  highlighted?: boolean;
  success?: boolean;
}) {
  return (
    <div
      className={[
        "flex-1 rounded-xl border p-4 transition duration-200",
        success
          ? "border-emerald-500/20 bg-emerald-500/[0.05]"
          : highlighted
            ? "border-violet-500/30 bg-violet-500/[0.07]"
            : "border-white/10 bg-black/20",
      ].join(" ")}
    >

      <div className="flex items-center gap-3">

        <div
          className={[
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
            success
              ? "bg-emerald-500/10 text-emerald-400"
              : highlighted
                ? "bg-violet-500/10 text-violet-300"
                : "bg-white/[0.04] text-zinc-500",
          ].join(" ")}
        >

          {icon}

        </div>

        <div className="min-w-0">

          <div className="flex items-center gap-2">

            <span className="text-[9px] font-medium text-zinc-700">

              {number}

            </span>

            <p
              className={[
                "text-xs font-semibold",
                success
                  ? "text-emerald-400"
                  : highlighted
                    ? "text-violet-300"
                    : "text-zinc-300",
              ].join(" ")}
            >

              {title}

            </p>

          </div>

          <p className="mt-1 truncate text-[10px] text-zinc-600">

            {description}

          </p>

        </div>

      </div>

    </div>
  );
}

function FlowConnector() {
  return (
    <div className="hidden shrink-0 items-center justify-center lg:flex">

      <ArrowUpRight
        size={14}
        className="text-zinc-700"
      />

    </div>
  );
}

/* =====================================================
   METRIC CARD
===================================================== */

function MetricCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/15">

      <div className="flex items-start justify-between">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-zinc-500">

          {icon}

        </div>

        <span className="text-2xl font-semibold tracking-tight text-white">

          {value}

        </span>

      </div>

      <p className="mt-5 text-sm font-medium text-zinc-400">

        {label}

      </p>

      <p className="mt-1 text-[11px] text-zinc-700">

        {description}

      </p>

    </div>
  );
}

/* =====================================================
   STATUS BADGE
===================================================== */

function StatusBadge({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] text-zinc-500">

      <span className="text-emerald-400">

        {icon}

      </span>

      {label}

    </div>
  );
}

/* =====================================================
   HEALTH ROW
===================================================== */

function HealthRow({
  label,
  value,
  active,
}: {
  label: string;
  value: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">

      <div className="flex items-center gap-3">

        <span
          className={
            active
              ? "h-2 w-2 rounded-full bg-emerald-400"
              : "h-2 w-2 rounded-full bg-zinc-700"
          }
        />

        <span className="text-sm text-zinc-400">

          {label}

        </span>

      </div>

      <span className="text-xs text-zinc-600">

        {value}

      </span>

    </div>
  );
}

/* =====================================================
   PAYMENT ROW
===================================================== */

function PaymentRow({
  transaction,
}: {
  transaction: Transaction;
}) {
  const shortAddress =
    transaction.sender
      ? `${transaction.sender.slice(
          0,
          6
        )}...${transaction.sender.slice(
          -6
        )}`
      : "Unknown";

  const formattedDate =
    transaction.timestamp
      ? new Date(
          transaction.timestamp
        ).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "Unknown time";

  return (
    <div className="flex flex-col gap-4 p-5 transition hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:p-6">

      <div className="flex min-w-0 items-center gap-4">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/[0.06] text-emerald-400">

          <CheckCircle2
            size={17}
          />

        </div>

        <div className="min-w-0">

          <p className="text-sm font-medium text-white">

            USDC payment

          </p>

          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-zinc-600">

            <span className="font-mono">

              {shortAddress}

            </span>

            <span>
              •
            </span>

            <span>

              {formattedDate}

            </span>

          </div>

        </div>

      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">

        <div className="text-right">

          <p className="text-sm font-semibold text-white">

            +
            {transaction.amount.toFixed(
              2
            )}
            {" "}
            USDC

          </p>

          <p className="mt-1 text-[10px] text-emerald-400">

            Confirmed

          </p>

        </div>

        {transaction.explorerUrl && (

          <a
            href={
              transaction.explorerUrl
            }
            target="_blank"
            rel="noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-600 transition hover:bg-white/[0.05] hover:text-white"
            title="View transaction"
          >

            <ExternalLink
              size={13}
            />

          </a>

        )}

      </div>

    </div>
  );
}

/* =====================================================
   EMPTY CHART
===================================================== */

function EmptyChart() {
  return (
    <div className="flex h-44 flex-col items-center justify-center">

      <BarChart3
        size={25}
        className="text-zinc-700"
      />

      <p className="mt-3 text-xs text-zinc-600">

        No payment activity yet

      </p>

    </div>
  );
}

export default Dashboard;