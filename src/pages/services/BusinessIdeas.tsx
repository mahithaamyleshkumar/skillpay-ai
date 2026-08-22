import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lightbulb,
  Loader2,
  LockKeyhole,
  Radio,
  Sparkles,
  Target,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useWallet } from "@txnlab/use-wallet-react";
import ReactMarkdown from "react-markdown";

import {
  requestPaidBusinessIdeas,
  type BusinessIdeasResponse,
} from "../../services/x402Client";

type PaymentStage =
  | "idle"
  | "request"
  | "payment"
  | "signing"
  | "settlement"
  | "success"
  | "error";

const paymentSteps = [
  {
    key: "request",
    number: "01",
    title: "AI Request",
    description: "Sending request",
  },
  {
    key: "payment",
    number: "02",
    title: "HTTP 402",
    description: "Payment required",
  },
  {
    key: "signing",
    number: "03",
    title: "Pera Approval",
    description: "Signing transaction",
  },
  {
    key: "settlement",
    number: "04",
    title: "Settlement",
    description: "Verifying payment",
  },
  {
    key: "success",
    number: "05",
    title: "AI Unlocked",
    description: "Response delivered",
  },
] as const;

function stageIndex(stage: PaymentStage) {
  switch (stage) {
    case "request":
      return 0;
    case "payment":
      return 1;
    case "signing":
      return 2;
    case "settlement":
      return 3;
    case "success":
      return 4;
    default:
      return -1;
  }
}

export default function BusinessIdeas() {
  const navigate = useNavigate();

  const {
    activeAccount,
    signTransactions,
  } = useWallet();

  const address =
    activeAccount?.address;

  const [interest, setInterest] =
    useState("");

  const [audience, setAudience] =
    useState("");

  const [problem, setProblem] =
    useState("");

  const [constraints, setConstraints] =
    useState("");

  const [result, setResult] =
    useState<BusinessIdeasResponse | null>(
      null
    );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [paymentStage, setPaymentStage] =
    useState<PaymentStage>("idle");

  const generateBusinessIdeas = async () => {
    setError("");
    setResult(null);
    setPaymentStage("idle");

    if (!address) {
      setError(
        "Connect your Pera Wallet before generating business ideas."
      );
      return;
    }

    if (
      !interest.trim() ||
      !audience.trim() ||
      !problem.trim()
    ) {
      setError(
        "Please complete the interest, audience, and problem fields before continuing."
      );
      return;
    }

    if (!signTransactions) {
      setError(
        "Pera Wallet signing is unavailable. Please reconnect your wallet."
      );
      return;
    }

    setLoading(true);

    try {
      /*
       * STEP 1
       * Start the paid AI request.
       */
      setPaymentStage("request");

      await delay(500);

      /*
       * STEP 2
       * The protected endpoint returns HTTP 402.
       */
      setPaymentStage("payment");

      await delay(500);

      /*
       * STEP 3
       * Pera signs the x402 payment.
       */
      setPaymentStage("signing");

      const walletSigner = async (
        txns: Uint8Array[],
        indexesToSign?: number[]
      ) => {
        if (!signTransactions) {
          throw new Error(
            "Pera Wallet signing is unavailable."
          );
        }

        return signTransactions(
          txns,
          indexesToSign
        );
      };

      /*
       * STEP 4
       *
       * requestPaidBusinessIdeas()
       *
       * performs the real x402 flow:
       *
       * request
       * → HTTP 402
       * → payment requirements
       * → Pera signing
       * → GoPlausible verification
       * → Algorand settlement
       * → AI response
       */
      const resultPromise =
        requestPaidBusinessIdeas(
          {
            interest:
              interest.trim(),

            audience:
              audience.trim(),

            problem:
              problem.trim(),

            constraints:
              constraints.trim(),
          },

          address,

          walletSigner
        );

      setPaymentStage(
        "settlement"
      );

      const result =
        await resultPromise;

      if (
        !result ||
        typeof result.ideas !== "string"
      ) {
        throw new Error(
          "The server did not return business ideas."
        );
      }

      setResult(result);

      /*
       * FINAL STATE
       */
      setPaymentStage("success");

    } catch (err) {
      console.error(
        "SKILLPAY BUSINESS IDEAS x402 ERROR",
        err
      );

      setPaymentStage("error");

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const currentStage =
    stageIndex(paymentStage);

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:px-10 lg:py-10">

        {/* BACK */}

        <button
          type="button"
          onClick={() =>
            navigate(
              "/dashboard/services"
            )
          }
          className="mb-8 flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to services
        </button>

        {/* HEADER */}

        <div className="mb-8">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.06] px-3 py-1.5 text-xs font-medium text-violet-300">

            <Lightbulb size={14} />

            SkillPay AI

          </div>

          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">

            <div>

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Business Ideas
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 sm:text-base">
                Discover practical business
                opportunities using AI-powered
                analysis and real-world problem
                discovery.
              </p>

            </div>

            {/* WALLET STATUS */}

            <div className="shrink-0">

              {address ? (

                <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10">

                    <CheckCircle2
                      size={18}
                      className="text-emerald-400"
                    />

                  </div>

                  <div>

                    <p className="text-xs font-semibold text-emerald-400">
                      Pera Connected
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      {address.slice(0, 6)}
                      ...
                      {address.slice(-6)}
                    </p>

                  </div>

                </div>

              ) : (

                <div className="flex items-center gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] px-4 py-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10">

                    <Wallet
                      size={18}
                      className="text-amber-400"
                    />

                  </div>

                  <div>

                    <p className="text-xs font-semibold text-amber-400">
                      Wallet required
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Connect Pera above
                    </p>

                  </div>

                </div>

              )}

            </div>

          </div>

        </div>

        {/* PAYMENT INFO */}

        <div className="mb-8 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/[0.08] to-transparent">

          <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10">

                <Wallet
                  size={19}
                  className="text-violet-300"
                />

              </div>

              <div>

                <p className="text-sm font-semibold text-violet-200">
                  Pay-per-use AI service
                </p>

                <p className="mt-1 text-sm leading-6 text-zinc-500">
                  One business discovery request
                  costs{" "}
                  <span className="font-medium text-zinc-300">
                    0.01 USDC
                  </span>{" "}
                  on Algorand TestNet.
                </p>

              </div>

            </div>

            <div className="flex flex-wrap gap-2">

              {[
                "x402",
                "Algorand",
                "USDC",
                "0.01 USDC",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-400"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

        </div>

        {/* LIVE x402 VISUALIZATION */}

        {paymentStage !== "idle" && (

          <div className="relative mb-8 overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/[0.08] via-black to-cyan-500/[0.04] p-6 shadow-2xl shadow-violet-950/20 sm:p-8">

            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="relative">

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <div className="flex items-center gap-2">

                    <Radio
                      size={16}
                      className={
                        loading
                          ? "animate-pulse text-violet-400"
                          : "text-emerald-400"
                      }
                    />

                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                      x402 Payment Protocol
                    </span>

                  </div>

                  <h2 className="mt-2 text-xl font-semibold sm:text-2xl">
                    Payment → AI unlock
                  </h2>

                  <p className="mt-2 text-sm text-zinc-500">
                    Watch the real payment flow
                    powering this AI request.
                  </p>

                </div>

                <div className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-right">

                  <p className="text-[10px] uppercase tracking-widest text-zinc-600">
                    Request value
                  </p>

                  <p className="mt-1 text-lg font-semibold text-white">
                    0.01 USDC
                  </p>

                  <p className="text-[10px] text-zinc-600">
                    Algorand TestNet
                  </p>

                </div>

              </div>

              {/* PROGRESS */}

              <div className="mt-8 hidden lg:block">

                <div className="relative h-1 rounded-full bg-white/5">

                  <div
                    className="absolute left-0 top-0 h-1 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-700"
                    style={{
                      width:
                        currentStage < 0
                          ? "0%"
                          : `${Math.min(
                              (currentStage /
                                4) *
                                100,
                              100
                            )}%`,
                    }}
                  />

                </div>

              </div>

              {/* STEPS */}

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">

                {paymentSteps.map(
                  (step, index) => {

                    const completed =
                      currentStage >
                      index;

                    const active =
                      currentStage ===
                        index &&
                      paymentStage !==
                        "success" &&
                      paymentStage !==
                        "error";

                    const success =
                      paymentStage ===
                        "success" &&
                      index <= 4;

                    return (
                      <div
                        key={step.key}
                        className={[
                          "relative overflow-hidden rounded-2xl border p-4 transition-all duration-500",
                          completed ||
                          success
                            ? "border-emerald-500/20 bg-emerald-500/[0.06]"
                            : active
                              ? "border-violet-500/40 bg-violet-500/[0.09] shadow-lg shadow-violet-950/20"
                              : "border-white/10 bg-black/30",
                        ].join(" ")}
                      >

                        {active && (
                          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
                        )}

                        <div className="relative flex items-start gap-3">

                          <div
                            className={[
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                              completed ||
                              success
                                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                : active
                                  ? "border-violet-500/30 bg-violet-500/10 text-violet-300"
                                  : "border-white/10 bg-white/5 text-zinc-600",
                            ].join(" ")}
                          >

                            {completed ||
                            success ? (
                              <CheckCircle2
                                size={17}
                              />
                            ) : active ? (
                              <Loader2
                                size={17}
                                className="animate-spin"
                              />
                            ) : (
                              <Circle
                                size={15}
                              />
                            )}

                          </div>

                          <div>

                            <p className="text-[10px] font-medium tracking-widest text-zinc-600">
                              {step.number}
                            </p>

                            <p
                              className={[
                                "mt-1 text-sm font-semibold",
                                completed ||
                                success
                                  ? "text-emerald-300"
                                  : active
                                    ? "text-violet-200"
                                    : "text-zinc-500",
                              ].join(" ")}
                            >
                              {step.title}
                            </p>

                            <p className="mt-1 text-[11px] text-zinc-600">
                              {step.description}
                            </p>

                          </div>

                        </div>

                      </div>
                    );
                  }
                )}

              </div>

              {/* STATUS */}

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4">

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex items-center gap-3">

                    {paymentStage ===
                    "success" ? (
                      <CheckCircle2
                        size={18}
                        className="text-emerald-400"
                      />
                    ) : paymentStage ===
                      "error" ? (
                      <Circle
                        size={18}
                        className="text-red-400"
                      />
                    ) : (
                      <Loader2
                        size={18}
                        className="animate-spin text-violet-400"
                      />
                    )}

                    <div>

                      <p className="text-sm font-medium text-white">

                        {paymentStage ===
                        "request"
                          ? "Creating AI request..."
                          : paymentStage ===
                            "payment"
                            ? "HTTP 402 Payment Required"
                            : paymentStage ===
                              "signing"
                              ? "Waiting for Pera wallet signature..."
                              : paymentStage ===
                                "settlement"
                                ? "Verifying payment and unlocking AI..."
                                : paymentStage ===
                                  "success"
                                  ? "Payment verified · AI service unlocked"
                                  : paymentStage ===
                                    "error"
                                    ? "Payment flow interrupted"
                                    : "Preparing payment..."}

                      </p>

                      <p className="mt-1 text-xs text-zinc-600">

                        {paymentStage ===
                        "payment"
                          ? "x402 has requested payment before the protected endpoint responds."
                          : paymentStage ===
                            "signing"
                            ? "Approve the transaction in your connected Pera Wallet."
                            : paymentStage ===
                              "settlement"
                              ? "GoPlausible is verifying and settling the Algorand payment."
                              : paymentStage ===
                                "success"
                                ? "Your paid AI request has completed successfully."
                                : "Real x402 payment flow in progress."}

                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-zinc-600">

                    <LockKeyhole
                      size={13}
                    />

                    Protected AI endpoint

                  </div>

                </div>

              </div>

              {/* TECHNICAL INFO */}

              <div className="mt-4 grid gap-3 sm:grid-cols-3">

                <InfoCard
                  title="Protocol"
                  value="HTTP 402 / x402"
                />

                <InfoCard
                  title="Asset"
                  value="USDC · ASA 10458941"
                />

                <InfoCard
                  title="Network"
                  value="Algorand TestNet"
                />

              </div>

            </div>

          </div>
        )}

        {/* FORM */}

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] shadow-2xl shadow-black/20">

          <div className="border-b border-white/10 p-6 sm:p-8">

            <h2 className="text-xl font-semibold">
              Discover an opportunity
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Tell the AI what you are interested
              in and what problem you want to solve.
            </p>

          </div>

          <div className="p-6 sm:p-8">

            <div className="grid gap-6 md:grid-cols-2">

              {/* INTEREST */}

              <div>

                <label className="flex items-center gap-2 text-sm font-medium text-zinc-300">

                  <Sparkles
                    size={15}
                    className="text-zinc-600"
                  />

                  Area of Interest

                </label>

                <input
                  value={interest}
                  onChange={(e) =>
                    setInterest(
                      e.target.value
                    )
                  }
                  placeholder="e.g. AI and education"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10"
                />

              </div>

              {/* AUDIENCE */}

              <div>

                <label className="flex items-center gap-2 text-sm font-medium text-zinc-300">

                  <Target
                    size={15}
                    className="text-zinc-600"
                  />

                  Target Audience

                </label>

                <input
                  value={audience}
                  onChange={(e) =>
                    setAudience(
                      e.target.value
                    )
                  }
                  placeholder="e.g. College students"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10"
                />

              </div>

              {/* PROBLEM */}

              <div className="md:col-span-2">

                <label className="text-sm font-medium text-zinc-300">
                  Problem to Solve
                </label>

                <textarea
                  value={problem}
                  onChange={(e) =>
                    setProblem(
                      e.target.value
                    )
                  }
                  rows={5}
                  placeholder="e.g. Students struggle to find practical projects and internships."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10"
                />

              </div>

              {/* CONSTRAINTS */}

              <div className="md:col-span-2">

                <label className="text-sm font-medium text-zinc-300">

                  Constraints

                  <span className="ml-2 text-xs text-zinc-700">
                    Optional
                  </span>

                </label>

                <textarea
                  value={constraints}
                  onChange={(e) =>
                    setConstraints(
                      e.target.value
                    )
                  }
                  rows={4}
                  placeholder="e.g. Small team, low initial budget."
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10"
                />

              </div>

            </div>

            {/* ERROR */}

            {error && (

              <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4">

                <p className="text-sm font-semibold text-red-400">
                  Request failed
                </p>

                <p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-zinc-500">
                  {error}
                </p>

              </div>

            )}

            {/* ACTION */}

            <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                  Service price
                </p>

                <div className="mt-1 flex items-center gap-2">

                  <p className="text-xl font-semibold text-white">
                    0.01 USDC
                  </p>

                  <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-400">
                    TestNet
                  </span>

                </div>

              </div>

              <button
                type="button"
                disabled={
                  loading ||
                  !address
                }
                onClick={
                  generateBusinessIdeas
                }
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-semibold text-black shadow-lg shadow-white/5 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
              >

                {loading ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />

                    Processing payment...
                  </>
                ) : (
                  <>
                    <Sparkles
                      size={17}
                    />

                    Generate Ideas

                    <ArrowRight
                      size={16}
                    />
                  </>
                )}

              </button>

            </div>

          </div>

        </div>

        {/* RESULT */}

        {result && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.025]">

            <div className="border-b border-emerald-500/10 bg-emerald-500/[0.04] px-6 py-6 sm:px-8">

              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">

                    <CheckCircle2
                      size={21}
                      className="text-emerald-400"
                    />

                  </div>

                  <div>

                    <div className="flex items-center gap-2">

                      <h2 className="text-xl font-semibold">
                        Business Ideas Generated
                      </h2>

                      <CheckCircle2
                        size={17}
                        className="text-emerald-400"
                      />

                    </div>

                    <p className="mt-1 text-sm text-zinc-500">
                      Your payment was verified
                      and the AI opportunities were
                      generated successfully.
                    </p>

                  </div>

                </div>

                <div className="flex flex-wrap gap-2">

                  <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-400">
                    ✓ Payment Verified
                  </span>

                  <span className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-xs text-zinc-400">
                    0.01 USDC
                  </span>

                  <span className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-xs text-zinc-400">
                    Algorand TestNet
                  </span>

                </div>

              </div>

            </div>

            <div className="p-6 sm:p-8 lg:p-10">

              <div className="mb-6">

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-violet-400">
                  AI Generated Output
                </p>

                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  Your Business Opportunities
                </h3>

              </div>

              <article className="max-w-none text-sm leading-7 text-zinc-300">

                <ReactMarkdown>
                  {result.ideas}
                </ReactMarkdown>

              </article>

            </div>

          </div>
        )}

        {/* FOOTER */}

        <div className="mt-8 pb-8 text-center">

          <p className="text-xs text-zinc-700">
            SkillPay AI · Pay-per-use AI services
            powered by x402 + Algorand
          </p>

        </div>

      </div>

    </div>
  );
}

/* =====================================================
   INFO CARD
===================================================== */

function InfoCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/5 bg-black/20 p-3">

      <p className="text-[9px] uppercase tracking-widest text-zinc-700">
        {title}
      </p>

      <p className="mt-1 text-xs font-medium text-zinc-400">
        {value}
      </p>

    </div>
  );
}

/* =====================================================
   DELAY
===================================================== */

function delay(
  milliseconds: number
) {
  return new Promise<void>(
    (resolve) => {
      window.setTimeout(
        resolve,
        milliseconds
      );
    }
  );
}