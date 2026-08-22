import {
  ArrowUpRight,
  BarChart3,
  Lightbulb,
  Globe,
  Share2,
} from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "Marketing Strategy",
    description:
      "Generate a practical marketing strategy tailored to your product, audience, and goals.",
    price: "Pay per use",
    featured: true,
  },
  {
    icon: Lightbulb,
    title: "Business Ideas",
    description:
      "Explore, evaluate, and refine business ideas using AI-powered market thinking.",
    price: "Pay per use",
    featured: false,
  },
  {
    icon: Globe,
    title: "Website Blueprint",
    description:
      "Turn an idea into a complete website structure, feature plan, and technology blueprint.",
    price: "Pay per use",
    featured: false,
  },
  {
    icon: Share2,
    title: "Social Content",
    description:
      "Create platform-ready social content, captions, hooks, and content ideas in seconds.",
    price: "Pay per use",
    featured: false,
  },
];

function ServicesPreview() {
  return (
    <section
      id="services"
      className="border-t border-white/10 px-6 py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-violet-400">
              AI Services
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Intelligence on demand.
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Access specialized AI capabilities without subscriptions.
              Choose a service, pay for the request, and get your result.
            </p>
          </div>

          <div className="text-sm text-zinc-500">
            Built for humans & autonomous agents.
          </div>
        </div>

        {/* Service cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 ${
                  service.featured
                    ? "border-violet-500/30 bg-violet-500/[0.06]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >

                {/* Background glow */}
                {service.featured && (
                  <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-violet-600/20 blur-3xl" />
                )}

                <div className="relative">

                  {/* Icon + status */}
                  <div className="flex items-start justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                      <Icon
                        size={21}
                        className={
                          service.featured
                            ? "text-violet-400"
                            : "text-zinc-300"
                        }
                      />
                    </div>

                    {service.featured && (
                      <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-300">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <h3 className="mt-8 text-2xl font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">
                    {service.description}
                  </p>

                  {/* Bottom */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">

                    <span className="text-sm text-zinc-500">
                      {service.price}
                    </span>

                    <button
                      className="flex items-center gap-2 text-sm font-medium text-white transition group-hover:text-violet-300"
                    >
                      Explore
                      <ArrowUpRight size={16} />
                    </button>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default ServicesPreview;