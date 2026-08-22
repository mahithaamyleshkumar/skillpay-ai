import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileText,
  Lightbulb,
  RefreshCw,
  Share2,
  Trash2,
  X,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useNavigate } from "react-router";

import {
  clearAIHistory,
  deleteAIHistory,
  getAIHistory,
  type AIHistoryItem,
} from "../services/aiHistory";

function getServiceIcon(
  service: string
) {
  if (
    service
      .toLowerCase()
      .includes("business")
  ) {
    return Lightbulb;
  }

  if (
    service
      .toLowerCase()
      .includes("social")
  ) {
    return Share2;
  }

  if (
    service
      .toLowerCase()
      .includes("website")
  ) {
    return FileText;
  }

  return FileText;
}

function getServiceDescription(
  service: string
) {
  if (
    service
      .toLowerCase()
      .includes("business")
  ) {
    return "AI-powered business opportunity analysis.";
  }

  if (
    service
      .toLowerCase()
      .includes("social")
  ) {
    return "AI-generated social media content.";
  }

  if (
    service
      .toLowerCase()
      .includes("website")
  ) {
    return "AI-generated website structure and blueprint.";
  }

  return "AI-powered marketing strategy.";
}

function formatDate(
  timestamp: string
) {
  const date =
    new Date(timestamp);

  return date.toLocaleString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );
}

function truncate(
  value: string,
  length = 150
) {
  if (
    value.length <= length
  ) {
    return value;
  }

  return (
    value.slice(0, length) +
    "..."
  );
}

export default function AIHistory() {
  const navigate =
    useNavigate();

  const [history, setHistory] =
    useState<AIHistoryItem[]>([]);

  const [selected, setSelected] =
    useState<AIHistoryItem | null>(
      null
    );

  const [refreshing, setRefreshing] =
    useState(false);

  const loadHistory =
    useCallback(() => {
      setHistory(
        getAIHistory()
      );
    }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  function refresh() {
    setRefreshing(true);

    loadHistory();

    window.setTimeout(
      () => {
        setRefreshing(false);
      },
      300
    );
  }

  function removeItem(
    id: string
  ) {
    deleteAIHistory(id);

    setHistory(
      getAIHistory()
    );

    if (
      selected?.id === id
    ) {
      setSelected(null);
    }
  }

  function clearHistory() {
    const confirmed =
      window.confirm(
        "Delete all AI history?"
      );

    if (!confirmed) {
      return;
    }

    clearAIHistory();

    setHistory([]);

    setSelected(null);
  }

  return (
    <div className="min-h-screen bg-[#050505] px-4 py-8 text-white sm:px-6 md:px-10 lg:py-10">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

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

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

            <div>

              <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-wider text-violet-400">

                <FileText
                  size={15}
                />

                AI history

              </div>

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">

                Your AI results

              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">

                Every successful paid AI request
                is saved here so you can return
                to your generated work anytime.

              </p>

            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={refresh}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-zinc-400 transition hover:bg-white/[0.07] hover:text-white"
              >

                <RefreshCw
                  size={14}
                  className={
                    refreshing
                      ? "animate-spin"
                      : ""
                  }
                />

                Refresh

              </button>

              {history.length >
                0 && (

                <button
                  type="button"
                  onClick={
                    clearHistory
                  }
                  className="flex items-center gap-2 rounded-xl border border-red-500/10 bg-red-500/[0.03] px-4 py-2.5 text-xs text-red-400 transition hover:bg-red-500/[0.08]"
                >

                  <Trash2
                    size={14}
                  />

                  Clear

                </button>

              )}

            </div>

          </div>

        </div>

        {/* SUMMARY */}

        <div className="mb-6 grid gap-4 sm:grid-cols-3">

          <SummaryCard
            label="AI requests"
            value={history.length.toString()}
            description="Saved results"
          />

          <SummaryCard
            label="Verified"
            value={
              history
                .filter(
                  (item) =>
                    item.paymentVerified
                )
                .length.toString()
            }
            description="Paid requests"
            success
          />

          <SummaryCard
            label="Total AI spend"
            value={`${(
              history.length *
              0.01
            ).toFixed(2)} USDC`}
            description="Based on saved requests"
          />

        </div>

        {/* EMPTY STATE */}

        {history.length ===
          0 && (

          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-600">

              <FileText
                size={23}
              />

            </div>

            <h2 className="mt-5 text-lg font-semibold">

              No AI results yet

            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-zinc-600">

              Generate a Marketing Strategy,
              Business Idea, Social Content,
              or Website Blueprint and your
              verified result will appear here.

            </p>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/dashboard/services"
                )
              }
              className="mt-6 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:bg-zinc-200"
            >

              Explore AI services

              <ArrowUpRight
                size={14}
              />

            </button>

          </div>

        )}

        {/* HISTORY */}

        {history.length >
          0 && (

          <div className="space-y-4">

            {history.map(
              (item) => {

                const Icon =
                  getServiceIcon(
                    item.service
                  );

                return (
                  <div
                    key={
                      item.id
                    }
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition hover:border-white/15 hover:bg-white/[0.035]"
                  >

                    <div className="p-5 sm:p-6">

                      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

                        <div className="flex min-w-0 gap-4">

                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400">

                            <Icon
                              size={19}
                            />

                          </div>

                          <div className="min-w-0">

                            <div className="flex flex-wrap items-center gap-2">

                              <h2 className="text-base font-semibold">

                                {item.service}

                              </h2>

                              {item.paymentVerified && (

                                <span className="flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-medium tracking-wider text-emerald-400">

                                  <CheckCircle2
                                    size={10}
                                  />

                                  VERIFIED

                                </span>

                              )}

                            </div>

                            <p className="mt-1 text-xs text-zinc-600">

                              {getServiceDescription(
                                item.service
                              )}

                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-zinc-700">

                              <span className="flex items-center gap-1">

                                <Clock3
                                  size={11}
                                />

                                {formatDate(
                                  item.timestamp
                                )}

                              </span>

                              <span>
                                •
                              </span>

                              <span>
                                {item.price}
                              </span>

                              <span>
                                •
                              </span>

                              <span>
                                {item.network}
                              </span>

                            </div>

                          </div>

                        </div>

                        <div className="flex shrink-0 items-center gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              setSelected(
                                item
                              )
                            }
                            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:bg-zinc-200"
                          >

                            View result

                            <ArrowUpRight
                              size={13}
                            />

                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              removeItem(
                                item.id
                              )
                            }
                            title="Delete result"
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-zinc-600 transition hover:border-red-500/20 hover:bg-red-500/[0.05] hover:text-red-400"
                          >

                            <Trash2
                              size={14}
                            />

                          </button>

                        </div>

                      </div>

                      <div className="mt-5 rounded-xl border border-white/5 bg-black/20 p-4">

                        <p className="mb-2 text-[9px] uppercase tracking-wider text-zinc-700">

                          Preview

                        </p>

                        <p className="whitespace-pre-wrap text-xs leading-6 text-zinc-500">

                          {truncate(
                            item.result
                          )}

                        </p>

                      </div>

                    </div>

                  </div>
                );
              }
            )}

          </div>

        )}

      </div>

      {/* RESULT MODAL */}

      {selected && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">

          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090909] shadow-2xl">

            <div className="flex items-center justify-between border-b border-white/10 p-5 sm:p-6">

              <div>

                <div className="flex items-center gap-2">

                  <h2 className="text-lg font-semibold">

                    {selected.service}

                  </h2>

                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[9px] text-emerald-400">

                    VERIFIED

                  </span>

                </div>

                <p className="mt-1 text-[10px] text-zinc-700">

                  {formatDate(
                    selected.timestamp
                  )}

                  {" • "}

                  {selected.price}

                  {" • "}

                  {selected.network}

                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setSelected(null)
                }
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-zinc-500 transition hover:bg-white/[0.05] hover:text-white"
              >

                <X
                  size={16}
                />

              </button>

            </div>

            <div className="overflow-y-auto p-5 sm:p-7">

              <div className="mb-6 rounded-xl border border-violet-500/15 bg-violet-500/[0.04] p-4">

                <p className="text-[9px] uppercase tracking-wider text-violet-400">

                  Payment proof

                </p>

                <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-zinc-500">

                  <span>
                    ✓ x402 verified
                  </span>

                  <span>
                    ✓ 0.01 USDC
                  </span>

                  <span>
                    ✓ Algorand TestNet
                  </span>

                  <span className="font-mono">

                    {selected.wallet
                      ? `${selected.wallet.slice(
                          0,
                          8
                        )}...${selected.wallet.slice(
                          -8
                        )}`
                      : "Wallet unavailable"}

                  </span>

                </div>

              </div>

              <div className="whitespace-pre-wrap text-sm leading-7 text-zinc-300">

                {selected.result}

              </div>

            </div>

            <div className="border-t border-white/10 p-4 sm:p-5">

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="text-[10px] text-zinc-700">

                  Saved locally in your browser

                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelected(null)
                  }
                  className="rounded-xl bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:bg-zinc-200"
                >

                  Close

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

/* =====================================================
   SUMMARY CARD
===================================================== */

function SummaryCard({
  label,
  value,
  description,
  success,
}: {
  label: string;
  value: string;
  description: string;
  success?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">

      <div
        className={[
          "flex h-9 w-9 items-center justify-center rounded-lg",
          success
            ? "bg-emerald-500/10 text-emerald-400"
            : "bg-white/[0.04] text-zinc-500",
        ].join(" ")}
      >

        <FileText
          size={17}
        />

      </div>

      <p className="mt-4 text-[10px] uppercase tracking-wider text-zinc-700">

        {label}

      </p>

      <p className="mt-1 text-2xl font-semibold">

        {value}

      </p>

      <p className="mt-1 text-[10px] text-zinc-700">

        {description}

      </p>

    </div>
  );
}