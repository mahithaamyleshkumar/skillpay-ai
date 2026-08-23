import {
  Search,
  Send,
  WalletCards,
  ShieldCheck,
  Sparkles,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "Find a capability",
    description:
      "Discover AI services through machine-readable resource metadata.",
    icon: Search,
  },
  {
    number: "02",
    title: "REQUEST",
    subtitle: "Ask the API",
    description:
      "Send a normal HTTP request to the AI service you need.",
    icon: Send,
  },
  {
    number: "03",
    title: "PAY",
    subtitle: "Approve 0.01 USDC",
    description:
      "x402 returns a payment challenge and your wallet authorizes it.",
    icon: WalletCards,
  },
  {
    number: "04",
    title: "VERIFY",
    subtitle: "Settle on Algorand",
    description:
      "GoPlausible facilitates verification and settlement.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "RECEIVE",
    subtitle: "Get intelligence",
    description:
      "Once payment is verified, the protected AI service responds.",
    icon: Sparkles,
  },
];

const benefits = [
  {
    title: "PAY-PER-REQUEST",
    description: "No subscription required.",
  },
  {
    title: "ON-CHAIN",
    description: "Payments settle on Algorand.",
  },
  {
    title: "MACHINE-READABLE",
    description: "Services expose structured discovery information.",
  },
  {
    title: "AGENT-READY",
    description: "Built toward autonomous AI commerce.",
  },
];

export default function AboutSkillPay() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] px-6 py-28 text-white sm:px-10 lg:px-16"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* =====================================================
            SECTION HEADER
        ===================================================== */}

        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium tracking-[0.22em] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
            ABOUT SKILLPAY AI
          </div>

          <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            AI shouldn't just generate.
            <br />

            <span className="bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent">
              It should transact.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            SkillPay AI transforms AI capabilities into programmable,
            pay-per-request services. Request a capability, authorize a
            micropayment, and receive the result through one seamless
            interaction.
          </p>

          {/* Technology badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["x402", "Algorand", "USDC", "GoPlausible"].map((item) => (
              <div
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur-xl"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* =====================================================
            MAIN PAYMENT FLOW
        ===================================================== */}

        <div className="relative mx-auto mt-20 max-w-5xl">
          {/* Connecting line */}
          <div className="pointer-events-none absolute left-1/2 top-10 hidden h-[calc(100%-80px)] w-px -translate-x-1/2 bg-gradient-to-b from-violet-500/0 via-violet-400/40 to-cyan-400/0 lg:block" />

          <div className="space-y-5">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative"
                >
                  <div
                    className={`relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.055] sm:p-7 ${
                      index % 2 === 0
                        ? "lg:mr-24"
                        : "lg:ml-24"
                    }`}
                  >
                    {/* Hover glow */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative flex items-center gap-5 sm:gap-7">
                      {/* Number */}
                      <div className="hidden shrink-0 font-mono text-xs tracking-[0.25em] text-zinc-600 sm:block">
                        {step.number}
                      </div>

                      {/* Icon */}
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-violet-300 shadow-[0_0_30px_rgba(139,92,246,0.08)] transition-all duration-500 group-hover:border-violet-400/30 group-hover:text-violet-200">
                        <Icon size={23} strokeWidth={1.7} />
                      </div>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-[11px] tracking-[0.22em] text-violet-300">
                            {step.title}
                          </span>

                          <span className="text-sm font-medium text-white">
                            {step.subtitle}
                          </span>
                        </div>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                          {step.description}
                        </p>
                      </div>

                      {/* Check */}
                      <CheckCircle2
                        size={18}
                        className="hidden shrink-0 text-zinc-700 transition-colors duration-500 group-hover:text-violet-300 sm:block"
                      />
                    </div>
                  </div>

                  {/* Mobile arrow */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center py-2 lg:hidden">
                      <ArrowDown
                        size={16}
                        className="text-zinc-700"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            BENEFITS
        ===================================================== */}

        <div className="mt-24 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group p-7 transition-colors duration-300 hover:bg-white/[0.035] ${
                index !== benefits.length - 1
                  ? "border-b border-white/10 sm:border-r lg:border-b-0"
                  : ""
              } ${
                index === 1
                  ? "sm:border-b-0 lg:border-r"
                  : ""
              }`}
            >
              <div className="mb-5 h-1 w-8 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 opacity-70 transition-all duration-300 group-hover:w-12" />

              <h3 className="text-xs font-semibold tracking-[0.18em] text-zinc-200">
                {benefit.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* =====================================================
            CLOSING STATEMENT
        ===================================================== */}

        <div className="relative mt-28 text-center">
          <div className="mx-auto mb-8 h-px max-w-xs bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <p className="text-sm font-medium uppercase tracking-[0.28em] text-zinc-600">
            The next layer of AI
          </p>

          <h3 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            From AI generation
            <br />
            <span className="text-zinc-500">
              to AI commerce.
            </span>
          </h3>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
            {["Discover", "Request", "Pay", "Verify", "Receive"].map(
              (item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <span className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-zinc-300">
                    {item}
                  </span>

                  {index < 4 && (
                    <span className="text-zinc-700">→</span>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}