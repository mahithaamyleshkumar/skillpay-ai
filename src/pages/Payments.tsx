import {
  ArrowDownToLine,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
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
  "http://127.0.0.1:4021";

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

export default function Payments() {
  const navigate =
    useNavigate();

  const [transactions, setTransactions] =
    useState<Transaction[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const loadPayments =
    useCallback(
      async (
        showRefresh = false
      ) => {
        try {
          if (showRefresh) {
            setRefreshing(true);
          } else {
            setLoading(true);
          }

          setError("");

          const response =
            await fetch(
              `${API_BASE}/api/activity?limit=100`
            );

          if (!response.ok) {
            throw new Error(
              `Server returned ${response.status}`
            );
          }

          const data =
            (await response.json()) as ActivityResponse;

          if (!data.success) {
            throw new Error(
              "Unable to load payment activity."
            );
          }

          setTransactions(
            data.transactions ?? []
          );
        } catch (err) {
          console.error(
            "Payments error:",
            err
          );

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load payments."
          );
        } finally {
          setLoading(false);
          setRefreshing(false);
        }
      },
      []
    );

  useEffect(() => {
    loadPayments();
  }, [loadPayments]);

  const filteredTransactions =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      if (!query) {
        return transactions;
      }

      return transactions.filter(
        (transaction) => {

          const id =
            transaction.id
              ?.toLowerCase() ?? "";

          const sender =
            transaction.sender
              ?.toLowerCase() ?? "";

          const receiver =
            transaction.receiver
              ?.toLowerCase() ?? "";

          return (
            id.includes(query) ||
            sender.includes(query) ||
            receiver.includes(query)
          );
        }
      );
    },
    [transactions, search]
  );

  const totalVolume =
    transactions.reduce(
      (total, transaction) =>
        total + transaction.amount,
      0
    );

  const successfulPayments =
    transactions.filter(
      (transaction) =>
        Boolean(
          transaction.confirmedRound
        )
    ).length;

  const averagePayment =
    transactions.length > 0
      ? totalVolume /
        transactions.length
      : 0;

  const latestPayment =
    transactions.length > 0
      ? transactions[0]
      : null;

  return (
    <div className="min-h-screen bg-[#050505] px-4 py-8 text-white sm:px-6 md:px-10 lg:py-10">

      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-8">

          <button
            type="button"
            onClick={() =>
              navigate("/dashboard")
            }
            className="mb-6 flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"
          >
            <ArrowLeft size={16} />

            Back to dashboard
          </button>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>

              <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-wider text-violet-400">

                <Wallet size={15} />

                On-chain payments

              </div>

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">

                Payment activity

              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">

                Every SkillPay AI payment is
                settled in USDC on Algorand
                through the x402 payment protocol.

              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                loadPayments(true)
              }
              disabled={refreshing}
              className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-400 transition hover:bg-white/[0.07] hover:text-white disabled:opacity-50"
            >

              <RefreshCw
                size={15}
                className={
                  refreshing
                    ? "animate-spin"
                    : ""
                }
              />

              Refresh
            </button>

          </div>

        </div>

        {/* =====================================================
            ERROR
        ===================================================== */}

        {error && (

          <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/[0.05] p-4 text-sm text-red-300">

            {error}

          </div>

        )}

        {/* =====================================================
            STATS
        ===================================================== */}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            icon={
              <Wallet size={18} />
            }
            label="Total spent"
            value={`${totalVolume.toFixed(
              2
            )} USDC`}
            description="Settled on-chain"
          />

          <StatCard
            icon={
              <Zap size={18} />
            }
            label="Payments"
            value={transactions.length.toString()}
            description="Blockchain transactions"
          />

          <StatCard
            icon={
              <ArrowDownToLine
                size={18}
              />
            }
            label="Average payment"
            value={`${averagePayment.toFixed(
              4
            )} USDC`}
            description="Average transaction"
          />

          <StatCard
            icon={
              <CheckCircle2
                size={18}
              />
            }
            label="Confirmed"
            value={`${successfulPayments}`}
            description="Successfully settled"
            success
          />

        </div>

        {/* =====================================================
            PAYMENT FLOW
        ===================================================== */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/[0.06] via-transparent to-cyan-500/[0.04]">

          <div className="p-6">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <p className="text-xs uppercase tracking-wider text-violet-400">
                  Payment infrastructure
                </p>

                <h2 className="mt-2 text-xl font-semibold">
                  Every payment has a trail.
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">

                  SkillPay AI uses HTTP 402
                  to request payment, Pera
                  to authorize the transaction,
                  GoPlausible to facilitate
                  settlement, and Algorand to
                  provide verifiable settlement.

                </p>

              </div>

              <div className="flex flex-wrap items-center gap-2 text-[10px]">

                <FlowStep label="AI Request" />

                <span className="text-zinc-700">
                  →
                </span>

                <FlowStep
                  label="402"
                  highlighted
                />

                <span className="text-zinc-700">
                  →
                </span>

                <FlowStep label="Pera" />

                <span className="text-zinc-700">
                  →
                </span>

                <FlowStep label="USDC" />

                <span className="text-zinc-700">
                  →
                </span>

                <FlowStep label="Algorand" />

                <span className="text-zinc-700">
                  →
                </span>

                <FlowStep
                  label="Settled"
                  success
                />

              </div>

            </div>

            <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-4 text-[10px] text-zinc-600">

              <span>
                x402 payment verification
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
                Algorand TestNet
              </span>

              <span>
                •
              </span>

              <span>
                GoPlausible facilitator
              </span>

            </div>

          </div>

        </section>

        {/* =====================================================
            LATEST VERIFIED PAYMENT
        ===================================================== */}

        {latestPayment && (

          <section className="mt-6 overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.035]">

            <div className="p-6">

              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">

                    <CheckCircle2
                      size={21}
                    />

                  </div>

                  <div>

                    <div className="flex flex-wrap items-center gap-2">

                      <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">

                        Latest verified payment

                      </p>

                      <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-medium tracking-wider text-emerald-400">

                        CONFIRMED

                      </span>

                    </div>

                    <h2 className="mt-2 text-xl font-semibold">

                      Payment settled on-chain

                    </h2>

                    <p className="mt-1 text-xs leading-5 text-zinc-600">

                      Real transaction recorded
                      on Algorand TestNet through
                      the x402 payment flow.

                    </p>

                  </div>

                </div>

                <div className="rounded-xl border border-white/10 bg-black/20 px-5 py-4">

                  <p className="text-[9px] uppercase tracking-wider text-zinc-700">

                    Amount

                  </p>

                  <p className="mt-1 text-2xl font-semibold tracking-tight text-white">

                    +
                    {latestPayment.amount.toFixed(
                      latestPayment.amount < 1
                        ? 4
                        : 2
                    )}
                    {" "}
                    <span className="text-sm text-zinc-500">
                      USDC
                    </span>

                  </p>

                </div>

              </div>

              <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">

                <DetailCard
                  label="Transaction"
                  value={
                    latestPayment.id
                      ? `${latestPayment.id.slice(
                          0,
                          10
                        )}...${latestPayment.id.slice(
                          -8
                        )}`
                      : "Unavailable"
                  }
                  mono
                />

                <DetailCard
                  label="Sender"
                  value={
                    latestPayment.sender
                      ? `${latestPayment.sender.slice(
                          0,
                          8
                        )}...${latestPayment.sender.slice(
                          -8
                        )}`
                      : "Unavailable"
                  }
                  mono
                />

                <DetailCard
                  label="Confirmation round"
                  value={
                    latestPayment.confirmedRound
                      ? latestPayment.confirmedRound.toLocaleString()
                      : "Pending"
                  }
                />

                <DetailCard
                  label="Network"
                  value="Algorand TestNet"
                />

              </div>

            </div>

            <div className="flex flex-col gap-4 border-t border-emerald-500/10 bg-black/20 p-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-zinc-600">

                <span>
                  USDC ASA 10458941
                </span>

                <span className="text-zinc-800">
                  •
                </span>

                <span>
                  x402 verified
                </span>

                <span className="text-zinc-800">
                  •
                </span>

                <span>
                  GoPlausible settlement
                </span>

              </div>

              {latestPayment.explorerUrl && (

                <a
                  href={
                    latestPayment.explorerUrl
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:bg-zinc-200"
                >

                  View on Algorand Explorer

                  <ExternalLink
                    size={13}
                  />

                </a>

              )}

            </div>

          </section>

        )}

        {/* =====================================================
            SEARCH
        ===================================================== */}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-lg font-semibold">
              Payment history
            </h2>

            <p className="mt-1 text-xs text-zinc-700">

              Real transactions from the
              Algorand Indexer

            </p>

          </div>

          <div className="relative w-full sm:w-80">

            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-700"
            />

            <input
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search transaction or wallet..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.02] py-2.5 pl-9 pr-4 text-xs text-white outline-none placeholder:text-zinc-700 focus:border-violet-500/40"
            />

          </div>

        </div>

        {/* =====================================================
            PAYMENT HISTORY
        ===================================================== */}

        <section className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">

          {loading ? (

            <div className="flex min-h-[300px] items-center justify-center">

              <div className="text-center">

                <Loader2
                  size={24}
                  className="mx-auto animate-spin text-zinc-600"
                />

                <p className="mt-3 text-xs text-zinc-700">

                  Loading blockchain payments...

                </p>

              </div>

            </div>

          ) : filteredTransactions.length ===
            0 ? (

            <div className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.03]">

                <Wallet
                  size={20}
                  className="text-zinc-700"
                />

              </div>

              <p className="mt-4 text-sm font-medium text-zinc-500">

                {search
                  ? "No matching payments"
                  : "No payments yet"}

              </p>

              <p className="mt-1 max-w-sm text-xs leading-5 text-zinc-700">

                {search
                  ? "Try searching with a different transaction ID or wallet address."
                  : "Completed x402 payments will appear here automatically."}

              </p>

            </div>

          ) : (

            <div className="divide-y divide-white/5">

              {filteredTransactions.map(
                (
                  transaction,
                  index
                ) => (

                  <PaymentRow
                    key={
                      transaction.id ??
                      `${transaction.timestamp}-${transaction.amount}-${index}`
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
            FOOTER INFO
        ===================================================== */}

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <p className="text-sm font-medium text-zinc-300">

                Verifiable AI commerce

              </p>

              <p className="mt-1 max-w-2xl text-xs leading-5 text-zinc-600">

                SkillPay AI does not rely on a
                private payment database as the
                source of truth. Completed payments
                are verifiable through Algorand
                blockchain settlement.

              </p>

            </div>

            <div className="flex flex-wrap items-center gap-2">

              <span className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-zinc-600">

                x402

              </span>

              <span className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-zinc-600">

                USDC

              </span>

              <span className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[10px] text-zinc-600">

                Algorand

              </span>

            </div>

          </div>

        </section>

      </div>

    </div>
  );
}

/* =====================================================
   STAT CARD
===================================================== */

function StatCard({
  icon,
  label,
  value,
  description,
  success,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
  success?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/15">

      <div className="flex items-start justify-between">

        <div
          className={[
            "flex h-9 w-9 items-center justify-center rounded-lg",
            success
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-white/[0.04] text-zinc-500",
          ].join(" ")}
        >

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
   FLOW STEP
===================================================== */

function FlowStep({
  label,
  highlighted,
  success,
}: {
  label: string;
  highlighted?: boolean;
  success?: boolean;
}) {
  return (
    <span
      className={[
        "rounded-lg border px-3 py-2 font-medium",
        success
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
          : highlighted
            ? "border-violet-500/30 bg-violet-500/10 text-violet-300"
            : "border-white/10 bg-black/20 text-zinc-500",
      ].join(" ")}
    >
      {label}
    </span>
  );
}

/* =====================================================
   DETAIL CARD
===================================================== */

function DetailCard({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="bg-[#070707] p-5">

      <p className="text-[9px] uppercase tracking-wider text-zinc-700">

        {label}

      </p>

      <p
        className={[
          "mt-2 break-all text-xs text-zinc-300",
          mono
            ? "font-mono"
            : "",
        ].join(" ")}
      >

        {value}

      </p>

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
  const shortId =
    transaction.id
      ? `${transaction.id.slice(
          0,
          8
        )}...${transaction.id.slice(
          -8
        )}`
      : "Unavailable";

  const shortSender =
    transaction.sender
      ? `${transaction.sender.slice(
          0,
          7
        )}...${transaction.sender.slice(
          -7
        )}`
      : "Unknown";

  const formattedDate =
    transaction.timestamp
      ? new Date(
          transaction.timestamp
        ).toLocaleString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }
        )
      : "Unknown time";

  return (
    <div className="group flex flex-col gap-5 p-5 transition hover:bg-white/[0.025] sm:p-6 lg:flex-row lg:items-center lg:justify-between">

      <div className="flex min-w-0 items-start gap-4">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/[0.06] text-emerald-400">

          <CheckCircle2
            size={17}
          />

        </div>

        <div className="min-w-0">

          <div className="flex flex-wrap items-center gap-2">

            <p className="text-sm font-medium text-white">

              USDC payment

            </p>

            <span className="rounded-full border border-emerald-500/15 bg-emerald-500/[0.06] px-2 py-0.5 text-[9px] text-emerald-400">

              CONFIRMED

            </span>

          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-zinc-600">

            <span className="font-mono">

              {shortId}

            </span>

            <span>
              •
            </span>

            <span className="font-mono">

              {shortSender}

            </span>

            <span>
              •
            </span>

            <span>

              {formattedDate}

            </span>

          </div>

          {transaction.confirmedRound && (

            <p className="mt-2 text-[10px] text-zinc-700">

              Confirmation round{" "}

              {transaction.confirmedRound.toLocaleString()}

            </p>

          )}

        </div>

      </div>

      <div className="flex items-center justify-between gap-5 lg:justify-end">

        <div className="text-right">

          <p className="text-sm font-semibold text-white">

            +
            {transaction.amount.toFixed(
              transaction.amount < 1
                ? 4
                : 2
            )}
            {" "}
            USDC

          </p>

          <p className="mt-1 text-[10px] text-emerald-400">

            On-chain settlement

          </p>

        </div>

        {transaction.explorerUrl && (

          <a
            href={
              transaction.explorerUrl
            }
            target="_blank"
            rel="noreferrer"
            title="View transaction on Algorand Explorer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-600 transition hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
          >

            <ExternalLink
              size={14}
            />

          </a>

        )}

      </div>

    </div>
  );
}
