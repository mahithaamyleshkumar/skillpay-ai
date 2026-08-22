import { ArrowUpRight } from "lucide-react";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black font-bold">
            S
          </div>

          <span className="text-lg font-semibold tracking-tight">
            SkillPay AI
          </span>
        </div>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a href="#services" className="transition hover:text-white">
            Services
          </a>

          <a href="#how-it-works" className="transition hover:text-white">
            How it works
          </a>

          <a href="#about" className="transition hover:text-white">
            About
          </a>
        </div>

        <a
          href="/dashboard"
          className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200"
        >
          Launch App
          <ArrowUpRight size={16} />
        </a>

      </div>
    </nav>
  );
}

export default Navbar;