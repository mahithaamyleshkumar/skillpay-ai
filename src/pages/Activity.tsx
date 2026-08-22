import {
  Activity as ActivityIcon,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  ExternalLink,
  RefreshCw,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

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
  network?: string;
  asset?: string;
  assetId?: string;
  receiver?: string;
  totalTransactions?: number;
  successfulTransactions?: number;
  totalVolume?: number;
  averagePayment?: number;
  transactions?: Transaction[];
  error?: string;
}

type ChartPoint = {
  date: string;
  payments: number;
  volume: number;
};

const API_URL = "http://localhost:4021";

function Activity() {
  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  const [totalTransactions, setTotalTransactions] =
    useState(0);

  const [successfulTransactions, setSuccessfulTransactions] =
    useState(0);

  const [totalVolume, setTotalVolume] =
    useState(0);

  const [averagePayment, setAveragePayment] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [lastUpdated, setLastUpdated] =
    useState<Date | null>(null);

  const loadActivity = useCallback(
    async (manual = false) => {
      if (manual) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const response =
          await fetch(
            `${API_URL}/api/activity?limit=100`
          );

        const data =
          (await response.json()) as ActivityResponse;

        if (!response.ok || !data.success) {
          throw new Error(
            data.error ||
              "Unable to load blockchain activity."
          );
        }

        const payments =
          Array.isArray(
            data.transactions
          )
            ? data.transactions
            : [];

        setTransactions(payments);

        setTotalTransactions(
          Number(
            data.totalTransactions ||
              payments.length
          )
        );

        setSuccessfulTransactions(
          Number(
            data.successfulTransactions ||
              payments.filter(
                (tx) =>
                  Boolean(
                    tx.confirmedRound
                  )
              ).length
          )
        );

        setTotalVolume(
          Number(
            data.totalVolume ||
              0
          )
        );

        setAveragePayment(
          Number(
            data.averagePayment ||
              0
          )
        );

        setLastUpdated(
          new Date()
        );
      } catch (err) {
        console.error(
          "Activity API error:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load blockchain activity."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    void loadActivity();

    const interval =
      window.setInterval(() => {
        void loadActivity();
      }, 30000);

    return () =>
      window.clearInterval(
        interval
      );
  }, [loadActivity]);

  const successRate =
    totalTransactions > 0
      ? (
          (successfulTransactions /
            totalTransactions) *
          100
        ).toFixed(1)
      : "0.0";

  /*
   * Build chart data from REAL blockchain
   * transaction timestamps.
   */
  const chartData = useMemo(() => {
    const grouped =
      new Map<
        string,
        {
          payments: number;
          volume: number;
        }
      >();

    transactions.forEach(
      (transaction) => {
        if (!transaction.timestamp) {
          return;
        }

        const date =
          new Date(
            transaction.timestamp
          );

        if (
          Number.isNaN(
            date.getTime()
          )
        ) {
          return;
        }

        const key =
          date.toLocaleDateString(
            "en-IN",
            {
              day: "2-digit",
              month: "short",
            }
          );

        const current =
          grouped.get(key) || {
            payments: 0,
            volume: 0,
          };

        current.payments += 1;
        current.volume +=
          Number(
            transaction.amount || 0
          );

        grouped.set(
          key,
          current
        );
      }
    );

    return Array.from(
      grouped.entries()
    )
      .reverse()
      .map(
        ([
          date,
          values,
        ]): ChartPoint => ({
          date,
          payments:
            values.payments,
          volume:
            Number(
              values.volume.toFixed(
                4
              )
            ),
        })
      );
  }, [transactions]);

  const recentTransactions =
    transactions.slice(0, 10);

  return (
    <div className="min-h-screen bg-[#050505] px-4 py-8 text-white sm:px-6 md:px-10 lg:py-10">

      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <div className="mb-3 flex items-center gap-2 text-sm text-violet-400">
              <ActivityIcon size={16} />

              <span>
                Blockchain analytics
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Activity
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500 sm:text-base">
              Real-time payment activity
              recorded on Algorand TestNet.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              void loadActivity(true)
            }
            disabled={refreshing}
            className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-zinc-400 transition hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={
                refreshing
                  ? "animate-spin"
                  : ""
              }
            />

            {refreshing
              ? "Refreshing..."
              : "Refresh activity"}
          </button>

        </div>

        {/* =====================================================
            LIVE STATUS
        ===================================================== */}

        <div className="mt-6 flex flex-wrap items-center gap-3">

          <span className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            LIVE BLOCKCHAIN DATA
          </span>

          <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[10px] text-zinc-600">
            Algorand TestNet
          </span>

          <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[10px] text-zinc-600">
            USDC · ASA 10458941
          </span>

          {lastUpdated && (
            <span className="flex items-center gap-1.5 text-[10px] text-zinc-700">
              <Clock3 size={12} />
              Updated{" "}
              {lastUpdated.toLocaleTimeString()}
            </span>
          )}

        </div>

        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/[0.05] p-5">

            <div className="flex items-start gap-3">

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
                <ActivityIcon
                  size={17}
                  className="text-red-400"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-red-400">
                  Unable to load activity
                </p>

                <p className="mt-1 text-xs leading-5 text-zinc-600">
                  {error}
                </p>
              </div>

            </div>

          </div>
        )}

        {/* =====================================================
            STAT CARDS
        ===================================================== */}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <MetricCard
            icon={<CreditCard size={18} />}
            label="Total payments"
            value={
              loading
                ? "—"
                : totalTransactions.toLocaleString()
            }
            description="Confirmed payment transactions"
          />

          <MetricCard
            icon={<TrendingUp size={18} />}
            label="Payment volume"
            value={
              loading
                ? "—"
                : `${totalVolume.toFixed(2)} USDC`
            }
            description="Total settled USDC"
            accent
          />

          <MetricCard
            icon={<Wallet size={18} />}
            label="Average payment"
            value={
              loading
                ? "—"
                : `${averagePayment.toFixed(
                    4
                  )} USDC`
            }
            description="Average transaction value"
          />

          <MetricCard
            icon={<CheckCircle2 size={18} />}
            label="Success rate"
            value={
              loading
                ? "—"
                : `${successRate}%`
            }
            description={`${successfulTransactions} confirmed`}
            success
          />

        </div>
                {/* =====================================================
            X402 PAYMENT TIMELINE
        ===================================================== */}

        <div className="mt-6 overflow-hidden rounded-2xl border border-violet-500/15 bg-gradient-to-r from-violet-500/[0.06] via-transparent to-cyan-500/[0.04]">

          <div className="border-b border-white/10 p-5 sm:p-6">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-[10px] uppercase tracking-wider text-violet-400">
                  x402 protocol flow
                </p>

                <h2 className="mt-1 text-lg font-semibold">
                  From AI request to verified settlement
                </h2>

                <p className="mt-1 max-w-2xl text-xs leading-5 text-zinc-600">
                  SkillPay AI turns an AI request into a
                  verifiable USDC transaction using HTTP 402,
                  Pera, GoPlausible and Algorand.
                </p>

              </div>

              <div className="flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] text-emerald-400">

                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />

                PAYMENT RAIL ACTIVE

              </div>

            </div>

          </div>

          <div className="overflow-x-auto p-5 sm:p-6">

            <div className="flex min-w-[900px] items-center justify-between gap-2">

              <TimelineStep
                number="01"
                title="AI Request"
                description="User requests an AI service"
                icon={<ActivityIcon size={16} />}
              />

              <TimelineArrow />

              <TimelineStep
                number="02"
                title="HTTP 402"
                description="Payment required"
                icon={<CreditCard size={16} />}
                violet
              />

              <TimelineArrow />

              <TimelineStep
                number="03"
                title="Pera Wallet"
                description="User approves payment"
                icon={<Wallet size={16} />}
              />

              <TimelineArrow />

              <TimelineStep
                number="04"
                title="USDC"
                description="0.01 USDC payment"
                icon={<TrendingUp size={16} />}
              />

              <TimelineArrow />

              <TimelineStep
                number="05"
                title="GoPlausible"
                description="Payment facilitated"
                icon={<Zap size={16} />}
              />

              <TimelineArrow />

              <TimelineStep
                number="06"
                title="Algorand"
                description="On-chain settlement"
                icon={<CheckCircle2 size={16} />}
                green
              />

              <TimelineArrow />

              <TimelineStep
                number="07"
                title="AI Response"
                description="Service unlocked"
                icon={<ArrowUpRight size={16} />}
                green
              />

            </div>

          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 px-5 py-4 text-[10px] text-zinc-700 sm:px-6">

            <span>
              HTTP 402 Payment Required
            </span>

            <span>
              •
            </span>

            <span>
              Algorand TestNet
            </span>

            <span>
              •
            </span>

            <span>
              USDC ASA 10458941
            </span>

            <span>
              •
            </span>

            <span>
              0.01 USDC / request
            </span>

          </div>

        </div>

        {/* =====================================================
            CHARTS
        ===================================================== */}

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">

          {/* PAYMENT ACTIVITY */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-xs text-zinc-600">
                  TRANSACTION ACTIVITY
                </p>

                <h2 className="mt-1 text-lg font-semibold">
                  Payment activity
                </h2>

                <p className="mt-1 text-xs text-zinc-700">
                  Transactions grouped by
                  blockchain date
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 text-violet-300">
                <ActivityIcon size={16} />
              </div>

            </div>

            <div className="mt-6 h-[280px]">

              {chartData.length === 0 ? (
                <EmptyChart
                  message={
                    loading
                      ? "Loading blockchain activity..."
                      : "No transaction history yet."
                  }
                />
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <AreaChart
                    data={chartData}
                    margin={{
                      top: 10,
                      right: 5,
                      left: -20,
                      bottom: 0,
                    }}
                  >
                    <defs>
                      <linearGradient
                        id="activityGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#8b5cf6"
                          stopOpacity={0.35}
                        />
                        <stop
                          offset="100%"
                          stopColor="#8b5cf6"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#ffffff"
                      strokeOpacity={0.05}
                      vertical={false}
                    />

                    <XAxis
                      dataKey="date"
                      tick={{
                        fill: "#52525b",
                        fontSize: 10,
                      }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{
                        fill: "#52525b",
                        fontSize: 10,
                      }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      content={
                        <ActivityTooltip />
                      }
                    />

                    <Area
                      type="monotone"
                      dataKey="payments"
                      stroke="#a78bfa"
                      strokeWidth={2}
                      fill="url(#activityGradient)"
                      activeDot={{
                        r: 5,
                        fill: "#a78bfa",
                        stroke: "#050505",
                        strokeWidth: 2,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}

            </div>
          </div>

          {/* VOLUME */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-xs text-zinc-600">
                  SETTLEMENT VOLUME
                </p>

                <h2 className="mt-1 text-lg font-semibold">
                  USDC volume
                </h2>

                <p className="mt-1 text-xs text-zinc-700">
                  Real settled payment value
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-300">
                <TrendingUp size={16} />
              </div>

            </div>

            <div className="mt-6 h-[280px]">

              {chartData.length === 0 ? (
                <EmptyChart
                  message={
                    loading
                      ? "Loading volume..."
                      : "No volume data yet."
                  }
                />
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <BarChart
                    data={chartData}
                    margin={{
                      top: 10,
                      right: 5,
                      left: -20,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid
                      stroke="#ffffff"
                      strokeOpacity={0.05}
                      vertical={false}
                    />

                    <XAxis
                      dataKey="date"
                      tick={{
                        fill: "#52525b",
                        fontSize: 10,
                      }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      tick={{
                        fill: "#52525b",
                        fontSize: 10,
                      }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      content={
                        <VolumeTooltip />
                      }
                    />

                    <Bar
                      dataKey="volume"
                      fill="#22d3ee"
                      radius={[
                        5,
                        5,
                        0,
                        0,
                      ]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}

            </div>
          </div>

        </div>

        {/* =====================================================
            NETWORK INSIGHT
        ===================================================== */}

        <div className="mt-6 overflow-hidden rounded-2xl border border-violet-500/15 bg-gradient-to-r from-violet-500/[0.06] via-transparent to-cyan-500/[0.04] p-5 sm:p-6">

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                <Zap size={19} />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  x402 payment infrastructure
                </p>

                <p className="mt-1 max-w-2xl text-xs leading-5 text-zinc-600">
                  Every successful AI request can
                  become a real USDC transaction
                  on Algorand. This dashboard reads
                  those transactions directly from
                  the Algorand Indexer.
                </p>
              </div>

            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex">

              <MiniStat
                label="Network"
                value="TestNet"
              />

              <MiniStat
                label="Asset"
                value="USDC"
              />

              <MiniStat
                label="Protocol"
                value="x402"
              />

            </div>

          </div>

        </div>

        {/* =====================================================
            TRANSACTIONS
        ===================================================== */}

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">

          <div className="flex flex-col gap-3 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div>
              <p className="text-xs text-zinc-600">
                BLOCKCHAIN LEDGER
              </p>

              <h2 className="mt-1 text-lg font-semibold">
                Recent transactions
              </h2>
            </div>

            <span className="w-fit rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-zinc-600">
              {transactions.length} loaded
            </span>

          </div>

          {loading ? (
            <LoadingRows />
          ) : recentTransactions.length ===
            0 ? (
            <div className="p-12 text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.03] text-zinc-700">
                <CreditCard size={20} />
              </div>

              <p className="mt-4 text-sm text-zinc-500">
                No blockchain payments yet.
              </p>

              <p className="mt-1 text-xs text-zinc-700">
                Generate an AI service to create
                your first x402 transaction.
              </p>

            </div>
          ) : (
            <div className="divide-y divide-white/5">

              {recentTransactions.map(
                (transaction) => (
                  <TransactionRow
                    key={
                      transaction.id ||
                      `${transaction.timestamp}-${transaction.sender}`
                    }
                    transaction={
                      transaction
                    }
                  />
                )
              )}

            </div>
          )}

        </div>

        {/* FOOTER */}

        <div className="pb-8 pt-6 text-center">
          <p className="text-[10px] text-zinc-700">
            Data source: Algorand Indexer ·
            SkillPay AI x402
          </p>
        </div>

      </div>
    </div>
  );
}

/* =========================================================
   METRIC CARD
========================================================= */

function MetricCard({
  icon,
  label,
  value,
  description,
  accent = false,
  success = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
  accent?: boolean;
  success?: boolean;
}) {
  return (
    <div
      className={[
        "rounded-2xl border bg-white/[0.02] p-5 transition hover:bg-white/[0.035]",
        accent
          ? "border-violet-500/20"
          : success
            ? "border-emerald-500/15"
            : "border-white/10",
      ].join(" ")}
    >
      <div className="flex items-start justify-between">

        <div
          className={[
            "flex h-9 w-9 items-center justify-center rounded-lg",
            accent
              ? "bg-violet-500/10 text-violet-300"
              : success
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-white/[0.04] text-zinc-500",
          ].join(" ")}
        >
          {icon}
        </div>

        {success && (
          <span className="flex items-center gap-1 text-[9px] text-emerald-400">
            <CheckCircle2 size={11} />
            Healthy
          </span>
        )}

      </div>

      <p className="mt-6 text-[10px] uppercase tracking-wider text-zinc-700">
        {label}
      </p>

      <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
        {value}
      </p>

      <p className="mt-2 text-xs text-zinc-700">
        {description}
      </p>

    </div>
  );
}

/* =========================================================
   TRANSACTION ROW
========================================================= */

function TransactionRow({
  transaction,
}: {
  transaction: Transaction;
}) {
  const shortSender =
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
        ).toLocaleString(
          "en-IN",
          {
            dateStyle: "medium",
            timeStyle: "short",
          }
        )
      : "Unknown time";

  return (
    <div className="flex flex-col gap-4 p-5 transition hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:p-6">

      <div className="flex min-w-0 items-start gap-4">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/15 bg-emerald-500/[0.06]">
          <CheckCircle2
            size={17}
            className="text-emerald-400"
          />
        </div>

        <div className="min-w-0">

          <div className="flex flex-wrap items-center gap-2">

            <p className="text-sm font-medium text-white">
              {transaction.amount.toFixed(
                transaction.amount < 1
                  ? 4
                  : 2
              )}{" "}
              USDC
            </p>

            <span className="rounded-full border border-emerald-500/15 bg-emerald-500/10 px-2 py-0.5 text-[9px] text-emerald-400">
              Confirmed
            </span>

          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-zinc-700">

            <span>
              From {shortSender}
            </span>

            {transaction.confirmedRound && (
              <span>
                Round{" "}
                {transaction.confirmedRound.toLocaleString()}
              </span>
            )}

            <span>
              {formattedDate}
            </span>

          </div>

        </div>

      </div>

      {transaction.explorerUrl && (
        <a
          href={
            transaction.explorerUrl
          }
          target="_blank"
          rel="noreferrer"
          className="flex w-fit items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-zinc-500 transition hover:bg-white/[0.04] hover:text-white"
        >
          View transaction
          <ExternalLink size={12} />
        </a>
      )}

    </div>
  );
}

/* =========================================================
   MINI STAT
========================================================= */

function MiniStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">

      <p className="text-[9px] uppercase tracking-wider text-zinc-700">
        {label}
      </p>

      <p className="mt-1 text-xs font-medium text-zinc-400">
        {value}
      </p>

    </div>
  );
}

/* =========================================================
   EMPTY CHART
========================================================= */

function EmptyChart({
  message,
}: {
  message: string;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.03] text-zinc-700">
        <ActivityIcon size={17} />
      </div>

      <p className="mt-3 text-xs text-zinc-600">
        {message}
      </p>

    </div>
  );
}

/* =========================================================
   LOADING
========================================================= */

function LoadingRows() {
  return (
    <div className="divide-y divide-white/5">

      {Array.from({
        length: 5,
      }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 p-6"
        >

          <div className="h-10 w-10 animate-pulse rounded-xl bg-white/[0.04]" />

          <div className="flex-1">
            <div className="h-3 w-32 animate-pulse rounded bg-white/[0.04]" />
            <div className="mt-3 h-2 w-56 animate-pulse rounded bg-white/[0.03]" />
          </div>

        </div>
      ))}

    </div>
  );
}

/* =========================================================
   CHART TOOLTIPS
========================================================= */

function ActivityTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    value?: number;
  }>;
  label?: string;
}) {
  if (
    !active ||
    !payload ||
    payload.length === 0
  ) {
    return null;
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0b] px-4 py-3 shadow-2xl">

      <p className="text-[10px] text-zinc-600">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-white">
        {payload[0]?.value || 0} payments
      </p>

    </div>
  );
}

function VolumeTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    value?: number;
  }>;
  label?: string;
}) {
  if (
    !active ||
    !payload ||
    payload.length === 0
  ) {
    return null;
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#0b0b0b] px-4 py-3 shadow-2xl">

      <p className="text-[10px] text-zinc-600">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-white">
        {Number(
          payload[0]?.value || 0
        ).toFixed(4)}{" "}
        USDC
      </p>

    </div>
  );
}
/* =========================================================
   X402 TIMELINE
========================================================= */

function TimelineStep({
  number,
  title,
  description,
  icon,
  violet = false,
  green = false,
}: {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  violet?: boolean;
  green?: boolean;
}) {
  return (
    <div className="flex min-w-[105px] flex-col items-center text-center">

      <div
        className={[
          "relative flex h-11 w-11 items-center justify-center rounded-xl border",
          green
            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
            : violet
              ? "border-violet-500/25 bg-violet-500/10 text-violet-300"
              : "border-white/10 bg-white/[0.04] text-zinc-500",
        ].join(" ")}
      >

        {icon}

        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full border border-[#050505] bg-[#111] px-1 text-[7px] text-zinc-500">

          {number}

        </span>

      </div>

      <p className="mt-3 text-[10px] font-medium text-zinc-300">

        {title}

      </p>

      <p className="mt-1 max-w-[105px] text-[8px] leading-4 text-zinc-700">

        {description}

      </p>

    </div>
  );
}

function TimelineArrow() {
  return (
    <div className="flex items-center gap-1">

      <div className="h-px w-5 bg-white/10" />

      <ArrowUpRight
        size={12}
        className="text-zinc-700"
      />

    </div>
  );
}

export default Activity;