import {
  FileText,
  Target,
  Mic2,
  Map,
  Clock3,
} from "lucide-react";

const careerServices = [
  {
    icon: FileText,
    title: "Resume Analyzer",
    description:
      "Analyze your resume, identify weaknesses, and get role-specific improvement suggestions.",
  },
  {
    icon: Target,
    title: "Skill Gap Analyzer",
    description:
      "Compare your current skills with a target role and discover what you need to learn next.",
  },
  {
    icon: Mic2,
    title: "Interview Generator",
    description:
      "Generate technical, behavioral, HR, and role-specific interview questions with AI.",
  },
  {
    icon: Map,
    title: "Learning Roadmap",
    description:
      "Turn your career goal into a structured, personalized learning roadmap.",
  },
];

function CareerServices() {
  return (
    <section
      id="career"
      className="border-t border-white/10 px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            SECTION HEADING
        ===================================================== */}

        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-violet-400">
              Career Intelligence
            </p>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/20 bg-violet-400/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
              <Clock3 size={11} />
              Coming Soon
            </span>
          </div>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Build skills.
            <br />

            <span className="text-zinc-500">
              Build your future.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            SkillPay AI will also help students and professionals
            understand their career path, prepare for opportunities,
            and make smarter learning decisions.
          </p>
        </div>

        {/* =====================================================
            CAREER SERVICES
        ===================================================== */}

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {careerServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/20 hover:bg-white/[0.04]"
              >

                {/* Subtle coming-soon glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-violet-500/5 blur-3xl transition duration-500 group-hover:bg-violet-500/10" />

                {/* Icon */}
                <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Icon
                    size={19}
                    className="text-zinc-300 transition group-hover:text-violet-400"
                  />
                </div>

                {/* Title */}
                <h3 className="relative mt-6 text-lg font-semibold text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="relative mt-3 text-sm leading-6 text-zinc-500">
                  {service.description}
                </p>

                {/* Coming Soon */}
                <div className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400/70" />
                  Coming Soon
                </div>

              </div>
            );
          })}

        </div>

        {/* =====================================================
            FUTURE VISION
        ===================================================== */}

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-8 text-center sm:px-10">

          <p className="text-sm font-medium text-zinc-400">
            Career Intelligence is part of our next phase.
          </p>

          <p className="mt-2 text-sm text-zinc-600">
            Personalized career guidance, skill analysis,
            interview preparation and learning roadmaps.
          </p>

        </div>

      </div>
    </section>
  );
}

export default CareerServices;