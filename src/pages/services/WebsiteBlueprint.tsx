import { useState } from "react";

import {
  ArrowLeft,
  CheckCircle2,
  Globe,
  Loader2,
  Sparkles,
  Wallet,
  ShieldCheck,
  Coins,
  Brain,
} from "lucide-react";

import { useNavigate } from "react-router";

import {
  useWallet,
} from "@txnlab/use-wallet-react";

import {
  requestPaidWebsiteBlueprint,
} from "../../services/x402Client";

type PaymentStep =
  | "idle"
  | "request"
  | "payment"
  | "wallet"
  | "settling"
  | "verified"
  | "ai"
  | "complete";

const paymentSteps = [
  {
    id: "request",
    label: "Request",
    description: "AI service requested",
    icon: Globe,
  },
  {
    id: "payment",
    label: "402",
    description: "Payment Required",
    icon: ShieldCheck,
  },
  {
    id: "wallet",
    label: "Wallet",
    description: "Pera approval",
    icon: Wallet,
  },
  {
    id: "settling",
    label: "Settlement",
    description: "0.01 USDC",
    icon: Coins,
  },
  {
    id: "verified",
    label: "Verified",
    description: "Algorand TestNet",
    icon: CheckCircle2,
  },
  {
    id: "ai",
    label: "AI Response",
    description: "Blueprint unlocked",
    icon: Brain,
  },
];

function PaymentFlow({
  currentStep,
}: {
  currentStep: PaymentStep;
}) {
  const stepOrder: PaymentStep[] = [
    "request",
    "payment",
    "wallet",
    "settling",
    "verified",
    "ai",
  ];

  const currentIndex =
    stepOrder.indexOf(currentStep);

  return (
    <div className="mb-8 overflow-hidden rounded-2xl border border-violet-500/20 bg-violet-500/[0.035] p-5 md:p-6">

      <div className="mb-5 flex items-center justify-between">

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-violet-400">
            x402 payment flow
          </p>

          <p className="mt-1 text-sm text-zinc-500">
            Pay only when the AI service is used
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-zinc-400">
          0.01 USDC
        </div>

      </div>

      <div className="grid gap-3 md:grid-cols-6">

        {paymentSteps.map(
          (step, index) => {

            const Icon =
              step.icon;

            const completed =
              currentIndex >
              index ||
              currentStep ===
                "complete";

            const active =
              currentStep ===
              step.id;

            return (
              <div
                key={step.id}
                className="relative"
              >

                <div
                  className={[
                    "rounded-xl border p-4 transition-all duration-500",
                    completed
                      ? "border-emerald-500/30 bg-emerald-500/[0.08]"
                      : active
                        ? "border-violet-500/50 bg-violet-500/[0.12] shadow-[0_0_25px_rgba(139,92,246,0.12)]"
                        : "border-white/10 bg-black/20",
                  ].join(" ")}
                >

                  <div className="flex items-center gap-3 md:block">

                    <div
                      className={[
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all",
                        completed
                          ? "bg-emerald-500/15 text-emerald-400"
                          : active
                            ? "bg-violet-500/15 text-violet-300"
                            : "bg-white/[0.05] text-zinc-600",
                      ].join(" ")}
                    >

                      {completed ? (
                        <CheckCircle2
                          size={17}
                        />
                      ) : active ? (
                        <Loader2
                          size={17}
                          className="animate-spin"
                        />
                      ) : (
                        <Icon
                          size={17}
                        />
                      )}

                    </div>

                    <div className="mt-0 md:mt-3">

                      <p
                        className={[
                          "text-xs font-semibold",
                          completed
                            ? "text-emerald-400"
                            : active
                              ? "text-violet-300"
                              : "text-zinc-500",
                        ].join(" ")}
                      >
                        {step.label}
                      </p>

                      <p className="mt-1 text-[10px] leading-4 text-zinc-600">
                        {step.description}
                      </p>

                    </div>

                  </div>

                </div>

                {index <
                  paymentSteps.length -
                    1 && (
                  <div className="hidden md:absolute md:-right-2 md:top-1/2 md:block md:h-px md:w-4 md:bg-white/10" />
                )}

              </div>
            );
          }
        )}

      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">

        <p className="text-[11px] text-zinc-600">

          HTTP 402 → Wallet approval →
          Algorand settlement → AI response

        </p>

        <span className="text-[11px] text-zinc-600">
          Algorand TestNet
        </span>

      </div>

    </div>
  );
}

export default function WebsiteBlueprint() {

  const navigate =
    useNavigate();

  const {
    activeAccount,
    signTransactions,
  } = useWallet();

  const address =
    activeAccount?.address ?? "";

  const [idea, setIdea] =
    useState("");

  const [audience, setAudience] =
    useState("");

  const [purpose, setPurpose] =
    useState("");

  const [style, setStyle] =
    useState(
      "Modern, premium and minimal"
    );

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState("");

  const [error, setError] =
    useState("");

  const [paymentStep, setPaymentStep] =
    useState<PaymentStep>("idle");

  async function handleGenerate() {

    setError("");
    setResult("");

    if (!idea.trim()) {
      setError(
        "Please enter your website idea."
      );
      return;
    }

    if (!audience.trim()) {
      setError(
        "Please enter your target audience."
      );
      return;
    }

    if (!purpose.trim()) {
      setError(
        "Please enter the website purpose."
      );
      return;
    }

    if (!address) {
      setError(
        "Pera Wallet is not connected. Please connect your wallet first."
      );
      return;
    }

    if (!signTransactions) {
      setError(
        "Wallet signing is unavailable."
      );
      return;
    }

    try {

      setLoading(true);

      setPaymentStep("request");

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            500
          )
      );

      setPaymentStep("payment");

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            700
          )
      );

      setPaymentStep("wallet");

      const response =
        await requestPaidWebsiteBlueprint(
          {
            idea:
              idea.trim(),

            audience:
              audience.trim(),

            purpose:
              purpose.trim(),

            style:
              style.trim(),
          },

          address,

          signTransactions
        );

      setPaymentStep("settling");

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            800
          )
      );

      setPaymentStep("verified");

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            700
          )
      );

      setPaymentStep("ai");

      if (
        !response.blueprint ||
        typeof response.blueprint !==
          "string"
      ) {
        throw new Error(
          "Payment succeeded, but no website blueprint was returned."
        );
      }

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            500
          )
      );

      setResult(
        response.blueprint
      );

      setPaymentStep(
        "complete"
      );

    } catch (err) {

      console.error(
        "Website Blueprint error:",
        err
      );

      setPaymentStep("idle");

      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate website blueprint."
      );

    } finally {

      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] px-6 py-10 text-white md:px-10">

      <div className="mx-auto max-w-6xl">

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
          <ArrowLeft
            size={16}
          />

          Back to services
        </button>

        {/* HEADER */}

        <div className="mb-10">

          <div className="mb-4 flex items-center gap-2 text-sm text-violet-400">

            <Globe
              size={17}
            />

            <span>
              AI Website Blueprint
            </span>

          </div>

          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">

            Turn your idea into a{" "}

            <span className="text-zinc-500">
              complete website blueprint.
            </span>

          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-500">

            Generate a practical sitemap,
            feature architecture, UX direction,
            technology stack, API structure
            and MVP roadmap.

          </p>

        </div>

        {/* PAYMENT FLOW */}

        {paymentStep !==
          "idle" && (
          <PaymentFlow
            currentStep={
              paymentStep
            }
          />
        )}

        {/* ERROR */}

        {error && (

          <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-400">

            {error}

          </div>

        )}

        {/* FORM */}

        {!result && (

          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">

              <div className="mb-6">

                <h2 className="text-lg font-semibold">
                  Website details
                </h2>

                <p className="mt-1 text-sm text-zinc-600">
                  Tell the AI what you want to build.
                </p>

              </div>

              <div className="space-y-5">

                <div>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Website Idea
                  </label>

                  <textarea
                    value={idea}
                    onChange={(event) =>
                      setIdea(
                        event.target.value
                      )
                    }
                    placeholder="Example: AI-powered internship platform"
                    rows={4}
                    className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-violet-500/50"
                  />

                </div>

                <div>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Target Audience
                  </label>

                  <input
                    value={audience}
                    onChange={(event) =>
                      setAudience(
                        event.target.value
                      )
                    }
                    placeholder="Example: College students"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-violet-500/50"
                  />

                </div>

                <div>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Website Purpose
                  </label>

                  <textarea
                    value={purpose}
                    onChange={(event) =>
                      setPurpose(
                        event.target.value
                      )
                    }
                    placeholder="Example: Help students discover internships and build practical projects"
                    rows={4}
                    className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-violet-500/50"
                  />

                </div>

                <div>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Design Style
                  </label>

                  <input
                    value={style}
                    onChange={(event) =>
                      setStyle(
                        event.target.value
                      )
                    }
                    placeholder="Modern, premium and minimal"
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-700 focus:border-violet-500/50"
                  />

                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={
                    handleGenerate
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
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

                      Generate Blueprint
                    </>

                  )}

                </button>

                <p className="text-center text-xs text-zinc-700">
                  0.01 USDC per generation ·
                  Algorand TestNet
                </p>

              </div>

            </div>

            {/* INFO */}

            <div className="rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-6">

              <p className="text-sm font-medium text-violet-300">
                What you'll receive
              </p>

              <div className="mt-6 space-y-4">

                {[
                  "Website overview",
                  "Target users",
                  "Core value proposition",
                  "Complete sitemap",
                  "Homepage structure",
                  "Core features",
                  "User journey",
                  "UI / UX direction",
                  "Recommended tech stack",
                  "Database structure",
                  "API architecture",
                  "MVP scope",
                  "Competitive advantage",
                  "Launch strategy",
                  "Future improvements",
                ].map(
                  (item) => (

                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-zinc-400"
                    >

                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-violet-400"
                      />

                      {item}

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

        )}

        {/* RESULT */}

        {result && (

          <div className="overflow-hidden rounded-2xl border border-emerald-500/20 bg-white/[0.02]">

            <div className="flex flex-col gap-4 border-b border-white/10 p-6 md:flex-row md:items-center md:justify-between">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">

                  <CheckCircle2
                    size={19}
                    className="text-emerald-400"
                  />

                </div>

                <div>

                  <h2 className="font-semibold">
                    Website Blueprint Ready
                  </h2>

                  <p className="text-xs text-zinc-600">
                    Payment verified ·
                    AI response unlocked
                  </p>

                </div>

              </div>

              <button
                type="button"
                onClick={() => {

                  setResult("");
                  setError("");
                  setPaymentStep(
                    "idle"
                  );

                }}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                Generate another
              </button>

            </div>

            <div className="max-h-[700px] overflow-y-auto whitespace-pre-wrap p-6 text-sm leading-7 text-zinc-300 md:p-8">

              {result}

            </div>

          </div>

        )}

      </div>

    </div>
  );
}
