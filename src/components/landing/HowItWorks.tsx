import {
  Bot,
  CreditCard,
  ShieldCheck,
  Sparkles,
  ArrowDown,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Bot,
    title: "Request",
    description: "An application or AI agent requests a specialized AI service.",
  },
  {
    number: "02",
    icon: CreditCard,
    title: "402 Payment Required",
    description: "The service responds with an x402 payment requirement.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Pay on Algorand",
    description: "The requester authorizes a small payment through the x402 flow.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Verify & Execute",
    description: "Payment is verified and the AI service processes the request.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/10 px-6 py-32"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-violet-400">
            How it works
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Commerce designed for
            <span className="text-zinc-500"> autonomous software.</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            SkillPay AI connects applications and AI agents to
            pay-per-use capabilities through x402 and Algorand.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">

                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/20">

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-600">
                      {step.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <Icon
                        size={18}
                        className="text-violet-400"
                      />
                    </div>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <ArrowDown
                    className="absolute -bottom-5 left-1/2 z-10 -translate-x-1/2 text-zinc-700 md:hidden"
                    size={18}
                  />
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;