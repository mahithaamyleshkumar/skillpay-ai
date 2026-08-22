import {
  FileText,
  Target,
  Mic2,
  Map,
  ArrowUpRight,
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

        {/* Section heading */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-violet-400">
            Career Intelligence
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Build skills.
            <br />
            <span className="text-zinc-500">
              Build your future.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            SkillPay AI also helps students and professionals
            understand their career path, prepare for opportunities,
            and make smarter learning decisions.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {careerServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Icon
                    size={19}
                    className="text-zinc-300 transition group-hover:text-violet-400"
                  />
                </div>

                <h3 className="mt-6 text-lg font-semibold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {service.description}
                </p>

                <button className="mt-6 flex items-center gap-2 text-sm font-medium text-zinc-300 transition group-hover:text-white">
                  Explore
                  <ArrowUpRight size={15} />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default CareerServices;