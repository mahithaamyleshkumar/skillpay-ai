import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import AboutSkillPay from "../components/landing/AboutSkillPay";
import HowItWorks from "../components/landing/HowItWorks";
import ServicesPreview from "../components/landing/ServicesPreview";
import CareerServices from "../components/landing/CareerServices";

function Landing() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050505] text-white">

      {/* =====================================================
          NAVIGATION
      ===================================================== */}
      <Navbar />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section id="home">
        <Hero />
      </section>

      {/* =====================================================
          ABOUT SKILLPAY AI
      ===================================================== */}
      <section id="about">
        <AboutSkillPay />
      </section>

      {/* =====================================================
          HOW SKILLPAY WORKS
      ===================================================== */}
      <section id="how-it-works">
        <HowItWorks />
      </section>

      {/* =====================================================
          AI SERVICES
      ===================================================== */}
      <section id="services">
        <ServicesPreview />
      </section>

      {/* =====================================================
          CAREER / ADDITIONAL SERVICES
      ===================================================== */}
      <section id="career">
        <CareerServices />
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="border-t border-white/10 bg-[#050505] px-6 py-10">

        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white font-bold text-black">
                S
              </div>

              <span className="text-lg font-semibold">
                SkillPay AI
              </span>

            </div>

            <p className="mt-3 max-w-md text-sm leading-6 text-zinc-500">
              Pay for AI only when you use it.
              Powered by x402, USDC and Algorand.
            </p>
          </div>

          {/* Footer Navigation */}
          <div className="flex flex-wrap gap-5 text-sm text-zinc-500">

            <a
              href="#home"
              className="transition hover:text-white"
            >
              Home
            </a>

            <a
              href="#about"
              className="transition hover:text-white"
            >
              About
            </a>

            <a
              href="#how-it-works"
              className="transition hover:text-white"
            >
              How It Works
            </a>

            <a
              href="#services"
              className="transition hover:text-white"
            >
              AI Services
            </a>

            <a
              href="/dashboard"
              className="transition hover:text-white"
            >
              Dashboard
            </a>

          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 pt-6 text-xs text-zinc-600">

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

            <span>
              © {new Date().getFullYear()} SkillPay AI
            </span>

            <span>
              x402 × Algorand × AI
            </span>

          </div>

        </div>

      </footer>

    </main>
  );
}

export default Landing;