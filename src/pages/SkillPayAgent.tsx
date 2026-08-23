import { useState } from "react";
import {
  Bot,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  WalletCards,
  ShieldCheck,
  Loader2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

import { useWallet } from "@txnlab/use-wallet-react";

import {
  requestPaidMarketing,
  requestPaidBusinessIdeas,
  requestPaidSocialContent,
  requestPaidWebsiteBlueprint,
} from "../services/x402Client";

type AgentStage =
  | "idle"
  | "thinking"
  | "discovering"
  | "planning"
  | "ready"
  | "paying"
  | "success"
  | "error";

type ServiceId =
  | "marketing"
  | "business"
  | "social"
  | "website";

interface Capability {
  id: ServiceId;
  title: string;
  description: string;
  price: number;
}

interface AgentResult {
  service: string;
  result: string;
}

const capabilities: Capability[] = [
  {
    id: "marketing",
    title: "Marketing Strategy",
    description:
      "Generate a complete marketing strategy for your product or idea.",
    price: 0.01,
  },
  {
    id: "social",
    title: "Social Content",
    description:
      "Create platform-specific social media content.",
    price: 0.01,
  },
  {
    id: "business",
    title: "Business Ideas",
    description:
      "Generate business opportunities based on your goals and audience.",
    price: 0.01,
  },
  {
    id: "website",
    title: "Website Blueprint",
    description:
      "Create a structured blueprint for your website.",
    price: 0.01,
  },
];

function detectCapabilities(
  input: string
): Capability[] {
  const text = input.toLowerCase();

  const selected: Capability[] = [];

  if (
    text.includes("marketing") ||
    text.includes("launch") ||
    text.includes("promote") ||
    text.includes("campaign")
  ) {
    selected.push(capabilities[0]);
  }

  if (
    text.includes("instagram") ||
    text.includes("facebook") ||
    text.includes("linkedin") ||
    text.includes("social") ||
    text.includes("post") ||
    text.includes("content")
  ) {
    selected.push(capabilities[1]);
  }

  if (
    text.includes("business") ||
    text.includes("startup") ||
    text.includes("idea")
  ) {
    selected.push(capabilities[2]);
  }

  if (
    text.includes("website") ||
    text.includes("landing page") ||
    text.includes("web")
  ) {
    selected.push(capabilities[3]);
  }

  if (selected.length === 0) {
    selected.push(capabilities[0]);
  }

  return selected.filter(
    (service, index, array) =>
      array.findIndex(
        (item) => item.id === service.id
      ) === index
  );
}

function extractResult(
  result: unknown
): string {
  if (
    result &&
    typeof result === "object"
  ) {
    const object =
      result as Record<
        string,
        unknown
      >;

    if (
      typeof object.strategy ===
      "string"
    ) {
      return object.strategy;
    }

    if (
      typeof object.ideas ===
      "string"
    ) {
      return object.ideas;
    }

    if (
      typeof object.content ===
      "string"
    ) {
      return object.content;
    }

    if (
      typeof object.blueprint ===
      "string"
    ) {
      return object.blueprint;
    }

    if (
      typeof object.message ===
      "string"
    ) {
      return object.message;
    }
  }

  return "";
}

function SkillPayAgent() {
  const {
    activeAccount,
    signTransactions,
  } = useWallet();

  const [input, setInput] =
    useState("");

  const [stage, setStage] =
    useState<AgentStage>("idle");

  const [selected, setSelected] =
    useState<Capability[]>([]);

  const [results, setResults] =
    useState<AgentResult[]>([]);

  const [currentService, setCurrentService] =
    useState("");

  const [error, setError] =
    useState("");

  const total =
    selected.reduce(
      (sum, capability) =>
        sum + capability.price,
      0
    );

  async function analyzeRequest() {
    if (!input.trim()) {
      return;
    }

    setError("");
    setResults([]);

    setStage("thinking");

    await new Promise((resolve) =>
      setTimeout(resolve, 700)
    );

    setStage("discovering");

    await new Promise((resolve) =>
      setTimeout(resolve, 700)
    );

    const discovered =
      detectCapabilities(input);

    setSelected(discovered);

    setStage("planning");

    await new Promise((resolve) =>
      setTimeout(resolve, 600)
    );

    setStage("ready");
  }

  async function executeAgent() {
    if (!activeAccount?.address) {
      setError(
        "Connect your Pera Wallet before using SkillPay Agent."
      );

      return;
    }

    if (!signTransactions) {
      setError(
        "Pera Wallet signing is unavailable. Please reconnect your wallet."
      );

      return;
    }

    if (selected.length === 0) {
      setError(
        "No SkillPay capabilities were selected."
      );

      return;
    }

    setError("");
    setResults([]);
    setStage("paying");

    const address =
      activeAccount.address;

    const signer = async (
      txns: Uint8Array[],
      indexesToSign?: number[]
    ) => {
      return signTransactions(
        txns,
        indexesToSign
      );
    };

    try {
      const generatedResults: AgentResult[] =
        [];

      if (
        selected.some(
          (service) =>
            service.id === "marketing"
        )
      ) {
        setCurrentService(
          "Marketing Strategy"
        );

        const result =
          await requestPaidMarketing(
            {
              product:
                input.trim(),

              audience:
                "College students and young professionals",

              goal:
                "Launch and grow the product",

              description:
                input.trim(),
            },
            address,
            signer
          );

        generatedResults.push({
          service:
            "Marketing Strategy",
          result:
            extractResult(result) ||
            "Marketing strategy generated successfully.",
        });
      }

      if (
        selected.some(
          (service) =>
            service.id === "social"
        )
      ) {
        setCurrentService(
          "Social Content"
        );

        const result =
          await requestPaidSocialContent(
            {
              platform:
                "Instagram",

              topic:
                input.trim(),

              audience:
                "College students and young professionals",

              goal:
                "Increase engagement and awareness",

              tone:
                "Energetic, educational and relatable",
            },
            address,
            signer
          );

        generatedResults.push({
          service:
            "Social Content",
          result:
            extractResult(result) ||
            "Social content generated successfully.",
        });
      }

      if (
        selected.some(
          (service) =>
            service.id === "business"
        )
      ) {
        setCurrentService(
          "Business Ideas"
        );

        const result =
          await requestPaidBusinessIdeas(
            {
              interest:
                input.trim(),

              audience:
                "College students and young professionals",

              problem:
                input.trim(),

              constraints:
                "Build an affordable, scalable digital product",
            },
            address,
            signer
          );

        generatedResults.push({
          service:
            "Business Ideas",
          result:
            extractResult(result) ||
            "Business ideas generated successfully.",
        });
      }

      if (
        selected.some(
          (service) =>
            service.id === "website"
        )
      ) {
        setCurrentService(
          "Website Blueprint"
        );

        const result =
          await requestPaidWebsiteBlueprint(
            {
              idea:
                input.trim(),

              audience:
                "College students and young professionals",

              purpose:
                "Create a high-converting website",

              style:
                "Modern, premium and minimal",
            },
            address,
            signer
          );

        generatedResults.push({
          service:
            "Website Blueprint",
          result:
            extractResult(result) ||
            "Website blueprint generated successfully.",
        });
      }

      setResults(
        generatedResults
      );

      setCurrentService("");
      setStage("success");
    } catch (err) {
      console.error(
        "SkillPay Agent execution failed:",
        err
      );

      setCurrentService("");

      setError(
        err instanceof Error
          ? err.message
          : "SkillPay Agent execution failed."
      );

      setStage("error");
    }
  }

  function resetAgent() {
    setInput("");
    setSelected([]);
    setResults([]);
    setCurrentService("");
    setError("");
    setStage("idle");
  }

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-12 text-white md:px-10">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="max-w-3xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
            <Bot size={14} />
            SkillPay Agent
          </div>

          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Tell AI what you want to accomplish.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 md:text-lg">
            SkillPay Agent discovers the AI capabilities
            required for your goal, calculates the cost,
            and executes them through x402 payments.
          </p>

        </div>

        {/* INPUT */}

        {stage === "idle" && (
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl md:p-7">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/5 text-violet-300">
                <Sparkles size={21} />
              </div>

              <div className="flex-1">

                <p className="text-sm font-medium text-zinc-300">
                  What would you like to accomplish?
                </p>

                <textarea
                  value={input}
                  onChange={(event) =>
                    setInput(
                      event.target.value
                    )
                  }
                  placeholder="Example: Launch my AI study planner and create an Instagram marketing campaign..."
                  className="mt-4 min-h-36 w-full resize-none rounded-2xl border border-white/10 bg-black/30 p-5 text-sm leading-6 text-white outline-none placeholder:text-zinc-600 focus:border-violet-400/40"
                />

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                  <p className="text-xs text-zinc-600">
                    The agent discovers the required paid capabilities.
                  </p>

                  <button
                    onClick={
                      analyzeRequest
                    }
                    disabled={
                      !input.trim()
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Ask SkillPay Agent
                    <ArrowRight size={16} />
                  </button>

                </div>

              </div>

            </div>

          </div>
        )}

        {/* PROCESSING */}

        {stage !== "idle" &&
          stage !== "ready" &&
          stage !== "success" &&
          stage !== "error" && (

          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.025] p-6 md:p-8">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/5 text-violet-300">
                <Loader2
                  size={21}
                  className="animate-spin"
                />
              </div>

              <div>

                <p className="text-sm font-semibold text-white">

                  {stage === "thinking" &&
                    "Understanding your goal..."}

                  {stage === "discovering" &&
                    "Discovering available capabilities..."}

                  {stage === "planning" &&
                    "Building your execution plan..."}

                  {stage === "paying" &&
                    `Executing ${
                      currentService ||
                      "SkillPay services"
                    }...`}

                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  {stage === "paying"
                    ? "Approve the payment in your Pera Wallet when prompted."
                    : "SkillPay Agent"}
                </p>

              </div>

            </div>

            {stage === "paying" && (
              <div className="mt-8 rounded-2xl border border-violet-400/20 bg-violet-400/5 p-5">

                <div className="flex items-center gap-3">

                  <WalletCards
                    size={20}
                    className="text-violet-300"
                  />

                  <div>

                    <p className="text-sm font-medium text-white">
                      x402 payment in progress
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      {currentService} · 0.01 USDC
                    </p>

                  </div>

                </div>

                <p className="mt-4 text-xs leading-5 text-zinc-600">
                  Your connected Pera Wallet will be asked
                  to approve the Algorand TestNet payment.
                </p>

              </div>
            )}

          </div>
        )}

        {/* READY PLAN */}

        {stage === "ready" && (
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_360px]">

            <div className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 md:p-8">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
                    Discovered capabilities
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold">
                    Execution plan
                  </h2>

                </div>

                <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-500">
                  {selected.length}{" "}
                  service
                  {selected.length !== 1
                    ? "s"
                    : ""}
                </div>

              </div>

              <div className="mt-7 space-y-3">

                {selected.map(
                  (
                    capability,
                    index
                  ) => (
                    <div
                      key={
                        capability.id
                      }
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                    >

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-zinc-300">
                        {index + 1}
                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="font-medium text-white">
                          {
                            capability.title
                          }
                        </p>

                        <p className="mt-1 text-xs leading-5 text-zinc-500">
                          {
                            capability.description
                          }
                        </p>

                      </div>

                      <div className="shrink-0 text-right">

                        <p className="text-sm font-semibold text-white">
                          {capability.price.toFixed(
                            2
                          )}{" "}
                          USDC
                        </p>

                        <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-600">
                          x402
                        </p>

                      </div>

                    </div>
                  )
                )}

              </div>

            </div>

            {/* PAYMENT CARD */}

            <div className="rounded-3xl border border-violet-400/20 bg-violet-400/[0.035] p-6">

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300">
                Payment plan
              </p>

              <div className="mt-6 space-y-4">

                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500">
                    Services
                  </span>

                  <span className="text-zinc-200">
                    {selected.length}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500">
                    Network
                  </span>

                  <span className="text-zinc-200">
                    Algorand TestNet
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-500">
                    Protocol
                  </span>

                  <span className="text-zinc-200">
                    x402
                  </span>
                </div>

                <div className="my-5 h-px bg-white/10" />

                <div className="flex items-end justify-between">

                  <div>

                    <p className="text-xs text-zinc-600">
                      Estimated total
                    </p>

                    <p className="mt-1 text-3xl font-semibold text-white">
                      {total.toFixed(2)}
                      <span className="ml-2 text-sm font-medium text-zinc-500">
                        USDC
                      </span>
                    </p>

                  </div>

                  <WalletCards
                    size={24}
                    className="text-violet-300"
                  />

                </div>

              </div>

              <button
                onClick={
                  executeAgent
                }
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                Review & Pay
                <ArrowRight size={16} />
              </button>

              <div className="mt-5 space-y-2">

                <div className="flex items-center gap-2 text-xs text-zinc-600">
                  <ShieldCheck size={14} />
                  Payment verified through GoPlausible
                </div>

                <div className="flex items-center gap-2 text-xs text-zinc-600">
                  <CheckCircle2 size={14} />
                  Settlement on Algorand TestNet
                </div>

              </div>

            </div>

          </div>
        )}

        {/* SUCCESS */}

        {stage === "success" && (
          <div className="mt-12">

            <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6 md:p-8">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/5 text-emerald-300">
                  <CheckCircle2 size={22} />
                </div>

                <div>

                  <p className="text-lg font-semibold text-white">
                    Agent execution complete
                  </p>

                  <p className="mt-1 text-sm text-zinc-500">
                    Payment verified and AI capabilities executed.
                  </p>

                </div>

              </div>

              <div className="mt-8 space-y-6">

                {results.map(
                  (item) => (
                    <div
                      key={
                        item.service
                      }
                      className="rounded-2xl border border-white/10 bg-black/20 p-5"
                    >

                      <div className="flex items-center gap-3">

                        <CheckCircle2
                          size={18}
                          className="text-emerald-300"
                        />

                        <h3 className="font-semibold text-white">
                          {
                            item.service
                          }
                        </h3>

                      </div>

                      <div className="mt-5 whitespace-pre-wrap text-sm leading-7 text-zinc-300">
                        {
                          item.result
                        }
                      </div>

                    </div>
                  )
                )}

              </div>

            </div>

            <button
              onClick={
                resetAgent
              }
              className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-600 transition hover:text-zinc-300"
            >
              <RotateCcw size={15} />
              Start another request
            </button>

          </div>
        )}

        {/* ERROR */}

        {stage === "error" && (
          <div className="mt-12">

            <div className="rounded-3xl border border-red-400/20 bg-red-400/[0.04] p-6 md:p-8">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-red-400/20 bg-red-400/5 text-red-300">
                  <AlertCircle size={22} />
                </div>

                <div>

                  <p className="font-semibold text-white">
                    Agent execution failed
                  </p>

                  <p className="mt-2 text-sm leading-6 text-red-200/70">
                    {error}
                  </p>

                </div>

              </div>

              <button
                onClick={
                  resetAgent
                }
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw size={15} />
                Try again
              </button>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}

export default SkillPayAgent;