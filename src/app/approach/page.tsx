import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { METHODOLOGY_STEPS } from "@/data/methodology";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = {
  title: "Our Advisory Approach | Arvanto Transformation Methodology",
  description:
    "Discover Arvanto's five-stage approach to business transformation: discover, diagnose, quantify, transform, and scale with measurable outcomes.",
  alternates: {
    canonical: "/approach",
  },
};

const PRINCIPLES = [
  {
    icon: "ph:chart-line-up-bold",
    title: "Evidence before assumptions",
    description:
      "We establish a clear baseline, test what the data tells us, and make the case for change before committing to a solution.",
  },
  {
    icon: "ph:users-three-bold",
    title: "Built with your people",
    description:
      "We work with the people who know the organisation best, so recommendations reflect real constraints and teams can carry them forward.",
  },
  {
    icon: "ph:arrows-clockwise-bold",
    title: "Designed to keep improving",
    description:
      "We define how progress will be measured and build feedback into delivery, helping teams adapt and sustain the value of change.",
  },
];

export default function ApproachPage() {
  return (
    <div className="bg-page text-dark dark:bg-page-dark dark:text-white">
      <PageHero
        eyebrow="The Arvanto approach"
        title="Turn strategic questions into measurable progress."
        description="A clear path from understanding the challenge to making change work in practice. We bring strategy, data, and execution together at every stage."
        images={[
          "/images/page-hero-strategy.jpg",
          "/images/page-hero-technology.jpg",
          "/images/page-hero-city.jpg",
          "/images/page-hero-team.jpg",
        ]}
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="#methodology"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-dark"
          >
            Explore the five stages
            <Icon
              aria-hidden="true"
              icon="ph:arrow-down-bold"
              className="h-4 w-4"
            />
          </Link>
          <Link
            href="/contactus"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-dark"
          >
            Talk through a challenge
            <Icon
              aria-hidden="true"
              icon="ph:arrow-up-right-bold"
              className="h-4 w-4"
            />
          </Link>
        </div>
      </PageHero>

      <main className="container mx-auto max-w-8xl space-y-20 px-5 py-14 sm:space-y-28 sm:py-20 2xl:px-0">
        <section className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              A connected journey
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              The right answer is only the beginning.
            </h2>
          </div>
          <div className="space-y-5 md:col-span-7">
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Important business challenges rarely fit inside one function.
              The facts may be unclear, the cost of a decision uncertain, or
              the path from strategy to day-to-day operations hard to see.
              Arvanto brings those questions into one focused process.
            </p>
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              We start by understanding your context, then test the opportunity
              and its value before shaping and delivering the change. The work
              does not stop at a recommendation: measurement and learning help
              your team sustain progress and see where to go next.
            </p>
            <p className="border-l-2 border-primary pl-5 text-base font-medium leading-relaxed sm:text-lg">
              Clear decisions. Practical execution. Progress you can track.
            </p>
          </div>
        </section>

        <section
          id="methodology"
          aria-labelledby="methodology-heading"
          className="scroll-mt-28"
        >
          <div className="mb-10 grid gap-5 md:grid-cols-12 md:items-end md:gap-10">
            <div className="md:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
                Our methodology
              </p>
              <h2
                id="methodology-heading"
                className="mt-3 text-3xl font-bold leading-tight sm:text-4xl"
              >
                Five stages. One line of sight to value.
              </h2>
            </div>
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg md:col-span-5">
              Each stage answers a different question, creates a tangible
              output, and informs what comes next. The work is tailored to
              your priorities rather than a one-size-fits-all playbook.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {METHODOLOGY_STEPS.map((step, index) => (
              <article
                key={step.step}
                className="relative grid gap-6 overflow-hidden rounded-3xl border border-dark/10 bg-white/70 p-6 transition-colors dark:border-white/10 dark:bg-white/[0.04] sm:p-8 md:grid-cols-12 md:gap-8 md:p-10"
              >
                {index < METHODOLOGY_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[4.25rem] top-[5.5rem] hidden w-px bg-primary/20 md:block"
                  />
                )}
                <div className="relative z-10 flex items-start gap-5 md:col-span-4 md:gap-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-page text-sm font-bold text-primary dark:bg-page-dark sm:h-14 sm:w-14">
                    {step.step}
                  </span>
                  <div className="pt-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      Stage {step.step}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-dark/55 dark:text-white/55">
                      {step.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-5 md:col-span-8">
                  <p className="max-w-3xl leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
                    {step.description}
                  </p>
                  <div className="border-t border-dark/10 pt-4 dark:border-white/10">
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-dark/50 dark:text-white/50">
                      What this stage produces
                    </p>
                    <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {step.keyOutputs.map((output) => (
                        <li
                          key={output}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-dark/80 dark:text-white/80"
                        >
                          <Icon
                            aria-hidden="true"
                            icon="ph:check-circle-bold"
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          />
                          {output}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="principles-heading">
          <div className="mb-8 max-w-3xl sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              What guides the work
            </p>
            <h2
              id="principles-heading"
              className="mt-3 text-3xl font-bold sm:text-4xl"
            >
              A rigorous process. A practical mindset.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              The stages give the work structure. These principles keep it
              grounded in what matters to your organisation.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map((principle) => (
              <article
                key={principle.title}
                className="rounded-3xl bg-dark/5 p-6 dark:bg-white/5 sm:p-8"
              >
                <Icon
                  aria-hidden="true"
                  icon={principle.icon}
                  className="h-8 w-8 text-primary"
                />
                <h3 className="mt-5 text-xl font-bold">{principle.title}</h3>
                <p className="mt-3 leading-relaxed text-dark/70 dark:text-white/70">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="approach-cta-heading"
          className="rounded-3xl bg-dark px-6 py-10 text-white sm:px-10 sm:py-14 md:px-14"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
                Start with the question
              </p>
              <h2
                id="approach-cta-heading"
                className="mt-3 text-3xl font-bold sm:text-4xl"
              >
                What would meaningful progress look like for you?
              </h2>
              <p className="mt-4 leading-relaxed text-white/75 sm:text-lg">
                Tell us what your organisation is working through. We will
                explore the challenge, the opportunity, and whether our
                approach is the right fit.
              </p>
            </div>
            <Link
              href="/contactus"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-dark md:self-center"
            >
              Talk to Arvanto
              <Icon
                aria-hidden="true"
                icon="ph:arrow-right-bold"
                className="h-4 w-4"
              />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
