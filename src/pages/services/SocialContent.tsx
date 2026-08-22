import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Loader2,
  LockKeyhole,
  Radio,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useWallet } from "@txnlab/use-wallet-react";
import ReactMarkdown from "react-markdown";

import {
  requestPaidSocialContent,
  type SocialContentResponse,
} from "../../services/x402Client";

type PaymentStage =
  | "idle"
  | "request"
  | "payment"
  | "signing"
  | "settlement"
  | "success"
  | "error";

const steps = [
  "AI Request",
  "HTTP 402",
  "Pera Approval",
  "Settlement",
  "Content Unlocked",
];

function getStageIndex(stage: PaymentStage) {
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

export default function SocialContent() {
  const navigate = useNavigate();

  const {
    activeAccount,
    signTransactions,
  } = useWallet();

  const address =
    activeAccount?.address;

  const [platform, setPlatform] =
    useState("Instagram");

  const [topic, setTopic] =
    useState("");

  const [audience, setAudience] =
    useState("");

  const [goal, setGoal] =
    useState("Engagement");

  const [tone, setTone] =
    useState("Bold and educational");

  const [result, setResult] =
    useState<SocialContentResponse | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [paymentStage, setPaymentStage] =
    useState<PaymentStage>("idle");

  const stageIndex =
    getStageIndex(paymentStage);

  async function generateContent() {
    setError("");
    setResult(null);

    if (!address) {
      setError(
        "Connect your Pera Wallet before generating content."
      );
      return;
    }

    if (!signTransactions) {
      setError(
        "Pera Wallet signing is unavailable. Please reconnect your wallet."
      );
      return;
    }

    if (!topic.trim()) {
      setError(
        "Please enter a topic."
      );
      return;
    }

    if (!audience.trim()) {
      setError(
        "Please enter your target audience."
      );
      return;
    }

    setLoading(true);
    setPaymentStage("request");

    try {
      const response =
        await requestPaidSocialContent(
          {
            platform,
            topic: topic.trim(),
            audience: audience.trim(),
            goal,
            tone,
          },
          address,
          signTransactions
        );

      setPaymentStage("success");

      setResult(response);

    } catch (err) {
      console.error(
        "SOCIAL CONTENT ERROR:",
        err
      );

      setPaymentStage("error");

      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate social content."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:px-10">

        {/* BACK */}

        <button
          type="button"
          onClick={() =>
            navigate(
              "/dashboard/services"
            )
          }
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to services
        </button>

        {/* HEADER */}

        <section className="mb-8">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.06] px-3 py-1.5 text-xs font-medium text-violet-300">
            <Sparkles size={14} />
            SkillPay AI
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

            <div className="max-w-2xl">

              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Social Content
              </h1>

              <p className="mt-3 text-sm leading-7 text-zinc-500 sm:text-base">
                Create platform-specific social content
                with AI and pay only when you use it.
              </p>

            </div>

            {/* WALLET STATUS */}

            <div className="shrink-0">

              {address ? (

                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] px-4 py-3">

                  <CheckCircle2
                    size={18}
                    className="text-emerald-400"
                  />

                  <div>
                    <p className="text-xs font-medium text-emerald-400">
                      Pera Connected
                    </p>

                    <p className="mt-1 text-[11px] text-zinc-600">
                      {address.slice(0, 6)}
                      ...
                      {address.slice(-6)}
                    </p>
                  </div>

                </div>

              ) : (

                <div className="flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] px-4 py-3">

                  <Wallet
                    size={18}
                    className="text-amber-400"
                  />

                  <div>
                    <p className="text-xs font-medium text-amber-400">
                      Wallet required
                    </p>

                    <p className="mt-1 text-[11px] text-zinc-600">
                      Connect Pera Wallet
                    </p>
                  </div>

                </div>

              )}

            </div>

          </div>

        </section>

        {/* PRICE BAR */}

        <section className="mb-8 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-sm font-medium text-violet-300">
                Pay-per-use AI
              </p>

              <p className="mt-1 text-sm text-zinc-500">
                One complete social content package.
              </p>

            </div>

            <div className="flex items-center gap-2">

              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-400">
                x402
              </span>

              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-400">
                Algorand
              </span>

              <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs font-medium text-white">
                0.01 USDC
              </span>

            </div>

          </div>

        </section>

        {/* PAYMENT VISUALIZATION */}

        {paymentStage !== "idle" && (

          <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">

            <div className="flex items-center justify-between">

              <div>

                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-violet-400">

                  <Radio
                    size={14}
                    className={
                      loading
                        ? "animate-pulse"
                        : ""
                    }
                  />

                  x402 Payment Flow

                </div>

                <h2 className="mt-2 text-lg font-semibold">
                  Payment verification
                </h2>

              </div>

              <div className="hidden rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs text-zinc-500 sm:block">
                0.01 USDC
              </div>

            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-5">

              {steps.map(
                (step, index) => {

                  const completed =
                    stageIndex > index ||
                    paymentStage ===
                      "success";

                  const active =
                    stageIndex === index &&
                    paymentStage !==
                      "error" &&
                    paymentStage !==
                      "success";

                  return (
                    <div
                      key={step}
                      className={[
                        "rounded-xl border p-4",
                        completed
                          ? "border-emerald-500/20 bg-emerald-500/[0.05]"
                          : active
                            ? "border-violet-500/30 bg-violet-500/[0.06]"
                            : "border-white/10 bg-black/20",
                      ].join(" ")}
                    >

                      <div className="flex items-center gap-3">

                        {completed ? (

                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-emerald-400"
                          />

                        ) : active ? (

                          <Loader2
                            size={17}
                            className="shrink-0 animate-spin text-violet-400"
                          />

                        ) : (

                          <Circle
                            size={15}
                            className="shrink-0 text-zinc-700"
                          />

                        )}

                        <span className="text-xs font-medium text-zinc-300">
                          {step}
                        </span>

                      </div>

                    </div>
                  );
                }
              )}

            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-600">

              <LockKeyhole size={13} />

              Protected by x402 payment verification

            </div>

          </section>
        )}

        {/* MAIN FORM */}

        <section className="rounded-2xl border border-white/10 bg-white/[0.02]">

          <div className="border-b border-white/10 px-6 py-6 sm:px-8">

            <h2 className="text-lg font-semibold">
              Create your content
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Configure the content you want the AI to create.
            </p>

          </div>

          <div className="px-6 py-7 sm:px-8">

            <div className="grid gap-6 md:grid-cols-2">

              {/* PLATFORM */}

              <FormField label="Platform">

                <select
                  value={platform}
                  onChange={(e) =>
                    setPlatform(
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500/50"
                >

                  <option value="Instagram">
                    Instagram
                  </option>

                  <option value="LinkedIn">
                    LinkedIn
                  </option>

                  <option value="X">
                    X
                  </option>

                  <option value="YouTube">
                    YouTube
                  </option>

                </select>

              </FormField>

              {/* GOAL */}

              <FormField label="Content Goal">

                <select
                  value={goal}
                  onChange={(e) =>
                    setGoal(
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500/50"
                >

                  <option>
                    Engagement
                  </option>

                  <option>
                    Education
                  </option>

                  <option>
                    Product launch
                  </option>

                  <option>
                    Sales
                  </option>

                  <option>
                    Brand awareness
                  </option>

                </select>

              </FormField>

              {/* TOPIC */}

              <div className="md:col-span-2">

                <FormField label="Topic">

                  <textarea
                    value={topic}
                    onChange={(e) =>
                      setTopic(
                        e.target.value
                      )
                    }
                    rows={5}
                    placeholder="Example: How AI can help college students build better projects"
                    className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50"
                  />

                </FormField>

              </div>

              {/* AUDIENCE */}

              <div className="md:col-span-2">

                <FormField label="Target Audience">

                  <input
                    value={audience}
                    onChange={(e) =>
                      setAudience(
                        e.target.value
                      )
                    }
                    placeholder="Example: College students interested in technology"
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-violet-500/50"
                  />

                </FormField>

              </div>

              {/* TONE */}

              <div className="md:col-span-2">

                <FormField label="Tone">

                  <select
                    value={tone}
                    onChange={(e) =>
                      setTone(
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500/50"
                  >

                    <option>
                      Bold and educational
                    </option>

                    <option>
                      Professional
                    </option>

                    <option>
                      Funny and casual
                    </option>

                    <option>
                      Inspirational
                    </option>

                    <option>
                      Minimal and premium
                    </option>

                  </select>

                </FormField>

              </div>

            </div>

            {/* ERROR */}

            {error && (

              <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/[0.05] px-4 py-4">

                <p className="text-sm font-medium text-red-400">
                  Request failed
                </p>

                <p className="mt-1 text-xs leading-5 text-zinc-500">
                  {error}
                </p>

              </div>

            )}

            {/* ACTION BAR */}

            <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-[10px] uppercase tracking-wider text-zinc-600">
                  Service price
                </p>

                <p className="mt-1 text-xl font-semibold">
                  0.01 USDC
                </p>

              </div>

              <button
                type="button"
                disabled={
                  loading ||
                  !address
                }
                onClick={
                  generateContent
                }
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
              >

                {loading ? (

                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />

                    Processing...

                  </>

                ) : (

                  <>
                    <Sparkles size={17} />

                    Generate Content

                    <ArrowRight size={16} />

                  </>

                )}

              </button>

            </div>

          </div>

        </section>

        {/* RESULT */}

        {result && (

          <section className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.025]">

            <div className="border-b border-emerald-500/10 px-6 py-6 sm:px-8">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">

                  <CheckCircle2
                    size={20}
                    className="text-emerald-400"
                  />

                </div>

                <div>

                  <h2 className="text-lg font-semibold">
                    Content Generated
                  </h2>

                  <p className="mt-1 text-xs text-zinc-500">
                    Payment verified successfully.
                  </p>

                </div>

              </div>

            </div>

            <div className="px-6 py-7 sm:px-8">

              <article className="max-w-none text-sm leading-7 text-zinc-300">

                <ReactMarkdown>
                  {result.content || ""}
                </ReactMarkdown>

              </article>

            </div>

          </section>

        )}

      </main>

    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-medium text-zinc-300">
        {label}
      </label>

      {children}

    </div>
  );
}