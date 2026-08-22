import { ArrowRight, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20">
      
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-5xl text-center">

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 backdrop-blur">
          <Sparkles size={15} />
          Autonomous AI Commerce
        </div>

        <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
          AI services.
          <br />
          <span className="text-zinc-500">
            Pay only when you use them.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
          SkillPay AI turns specialized AI capabilities into
          pay-per-use services that applications and AI agents
          can access through x402 payments on Algorand.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <a
            href="/dashboard"
            className="group flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-zinc-200"
          >
            Explore Services
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

          <a
            href="#how-it-works"
            className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            How It Works
          </a>

        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-3 text-xs tracking-widest text-zinc-500">
          <span className="rounded-full border border-white/10 px-4 py-2">
            x402
          </span>

          <span className="rounded-full border border-white/10 px-4 py-2">
            ALGORAND
          </span>

          <span className="rounded-full border border-white/10 px-4 py-2">
            PAY-PER-USE
          </span>

          <span className="rounded-full border border-white/10 px-4 py-2">
            AI SERVICES
          </span>
        </div>

      </div>
    </section>
  );
}

export default Hero;