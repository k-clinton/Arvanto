import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = {
  title: "Arvanto Ventures | Building Businesses for What's Next",
  description:
    "Arvanto Ventures turns promising ideas into durable businesses through venture building, proprietary technology, and strategic partnerships.",
  alternates: {
    canonical: "/ventures",
  },
};

const VENTURE_PATHS = [
  {
    number: "01",
    icon: "ph:lightbulb-filament-bold",
    title: "Find the opportunity",
    description:
      "We look for meaningful problems, underserved needs, and emerging shifts where a new product or business can create lasting value.",
  },
  {
    number: "02",
    icon: "ph:rocket-launch-bold",
    title: "Build with intent",
    description:
      "We shape and test the proposition, develop the technology and operating model, and learn early what it takes to reach the market.",
  },
  {
    number: "03",
    icon: "ph:handshake-bold",
    title: "Grow through partnership",
    description:
      "We bring together the right expertise, operators, and strategic partners to help a promising venture become a sustainable business.",
  },
];

const EXPLORATION_AREAS = [
  {
    icon: "ph:brain-bold",
    title: "Applied AI & decision systems",
    description:
      "Practical tools that help organisations make better decisions, improve workflows, and put data to work.",
  },
  {
    icon: "ph:circles-three-plus-bold",
    title: "Enterprise technology",
    description:
      "Digital products and platforms that address persistent operational challenges and create room to scale.",
  },
  {
    icon: "ph:chart-line-up-bold",
    title: "New business models",
    description:
      "Venture concepts that connect market needs with distinctive capabilities, sustainable economics, and clear routes to adoption.",
  },
];

const PARTNERSHIP_SIGNALS = [
  "A real customer or operational problem to solve",
  "A clear reason this is the right moment to build",
  "Potential to create durable, measurable value",
  "Partners ready to contribute, learn, and execute",
];

export default function VenturesPage() {
  return (
    <div className="bg-page text-dark dark:bg-page-dark dark:text-white">
      <PageHero
        eyebrow="Arvanto Ventures"
        title="Build what the market needs next."
        description="We turn promising ideas into durable businesses—combining strategic insight, technology, and hands-on venture building to move from opportunity to something real."
        images={[
          "/images/page-hero-technology.jpg",
          "/images/page-hero-strategy.jpg",
          "/images/page-hero-city.jpg",
          "/images/page-hero-team.jpg",
        ]}
      >
      </PageHero>

      <main className="container mx-auto max-w-8xl space-y-20 px-5 py-14 sm:space-y-28 sm:py-20 2xl:px-0">
        <section className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              Beyond the recommendation
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              From a business challenge to a business of its own.
            </h2>
          </div>
          <div className="space-y-5 md:col-span-7">
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Good opportunities often emerge while solving real business
              problems. Arvanto Ventures gives those ideas a path beyond
              strategy: we explore the need, test the proposition, and help
              develop the capabilities required to make it work in the real
              world.
            </p>
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              We bring an operator&apos;s mindset to venture building, drawing
              on Arvanto&apos;s experience in strategy, technology, data, and
              transformation. The aim is not to chase novelty, but to build
              useful solutions with a credible path to adoption and long-term
              value.
            </p>
            <p className="border-l-2 border-primary pl-5 text-base font-medium leading-relaxed sm:text-lg">
              Insight creates the starting point. Execution creates the
              venture.
            </p>
          </div>
        </section>

        <section
          id="venture-model"
          aria-labelledby="venture-model-heading"
          className="scroll-mt-28"
        >
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              How we work
            </p>
            <h2
              id="venture-model-heading"
              className="mt-3 text-3xl font-bold leading-tight sm:text-4xl"
            >
              A disciplined route from insight to impact.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Every opportunity is different. Our approach keeps the focus on
              evidence, customer value, and the practical work required to
              build something that lasts.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {VENTURE_PATHS.map((path) => (
              <article
                key={path.number}
                className="flex flex-col rounded-3xl border border-dark/10 bg-white/60 p-6 dark:border-white/10 dark:bg-white/[0.04] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[0.18em] text-primary">
                    {path.number}
                  </span>
                  <Icon
                    aria-hidden="true"
                    icon={path.icon}
                    className="h-7 w-7 text-primary"
                  />
                </div>
                <h3 className="mt-8 text-xl font-bold sm:text-2xl">
                  {path.title}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-dark/70 dark:text-white/70">
                  {path.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="exploration-heading"
          className="grid gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              Where we explore
            </p>
            <h2
              id="exploration-heading"
              className="mt-3 text-3xl font-bold leading-tight sm:text-4xl"
            >
              Ideas grounded in real needs.
            </h2>
            <p className="mt-4 leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              We are especially interested in opportunities where technology
              and commercial understanding can unlock a better way forward.
              These are areas of exploration, not a closed list.
            </p>
          </div>
          <div className="divide-y divide-dark/10 border-y border-dark/10 dark:divide-white/10 dark:border-white/10 lg:col-span-8">
            {EXPLORATION_AREAS.map((area) => (
              <article
                key={area.title}
                className="grid gap-3 py-6 sm:grid-cols-[auto_1fr] sm:gap-5 sm:py-7"
              >
                <Icon
                  aria-hidden="true"
                  icon={area.icon}
                  className="h-7 w-7 text-primary"
                />
                <div>
                  <h3 className="text-lg font-bold sm:text-xl">{area.title}</h3>
                  <p className="mt-2 leading-relaxed text-dark/70 dark:text-white/70">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="partnership-heading"
          className="grid overflow-hidden rounded-3xl bg-dark text-white md:grid-cols-12"
        >
          <div className="p-6 sm:p-10 md:col-span-5 md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              The right fit
            </p>
            <h2
              id="partnership-heading"
              className="mt-3 text-3xl font-bold leading-tight sm:text-4xl"
            >
              Ambition matters. Evidence matters more.
            </h2>
            <p className="mt-4 leading-relaxed text-white/70 sm:text-lg">
              We welcome conversations with founders, operators, and
              organisations exploring a venture or strategic partnership.
            </p>
          </div>
          <div className="border-t border-white/15 p-6 sm:p-10 md:col-span-7 md:border-l md:border-t-0 md:p-12">
            <p className="mb-5 text-sm font-semibold text-white/60">
              Strong opportunities tend to have:
            </p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {PARTNERSHIP_SIGNALS.map((signal) => (
                <li
                  key={signal}
                  className="flex items-start gap-3 leading-relaxed text-white/85"
                >
                  <Icon
                    aria-hidden="true"
                    icon="ph:check-circle-bold"
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  />
                  {signal}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="ventures-cta-heading"
          className="rounded-3xl border border-dark/10 bg-dark/5 px-6 py-10 text-center dark:border-white/10 dark:bg-white/5 sm:px-10 sm:py-14"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
            Start a conversation
          </p>
          <h2
            id="ventures-cta-heading"
            className="mx-auto mt-3 max-w-3xl text-3xl font-bold sm:text-4xl"
          >
            Have an opportunity worth building?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
            Tell us what you are exploring, who it could serve, and what makes
            the opportunity compelling. We will take it from there together.
          </p>
          <Link
            href="/contactus"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition-colors hover:bg-dark dark:hover:bg-white dark:hover:text-dark"
          >
            Talk to Arvanto Ventures
            <Icon
              aria-hidden="true"
              icon="ph:arrow-right-bold"
              className="h-4 w-4"
            />
          </Link>
        </section>
      </main>
    </div>
  );
}
