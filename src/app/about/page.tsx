import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = {
  title: "About Arvanto | Business Advisory, Strategy & Transformation Consultancy",
  description:
    "Arvanto is a business advisory and consultancy firm combining strategy, data intelligence, and practical AI. We help organisations turn complexity into measurable value. Founded in Kenya with global reach",
  alternates: {
    canonical: "/about",
  },
};

const PILLARS = [
  {
    icon: "ph:compass-tool-bold",
    title: "Strategy",
    description:
      "We help leadership teams define direction, prioritise the initiatives that matter most, and create shared clarity on what comes next. Our strategy consulting work focuses on resilient growth and practical market positioning.",
  },
  {
    icon: "ph:chart-line-up-bold",
    title: "Data and intelligence",
    description:
      "We turn complex information into decision-ready insight. Through advanced analytics and decision intelligence, we surface the signals that answer critical questions and support better choices under uncertainty.",
  },
  {
    icon: "ph:brain-bold",
    title: "AI and technology",
    description:
      "We identify practical applications of AI and technology that improve decision speed, simplify processes, or open new sources of value. Our focus remains on usable systems, not experimental pilots.",
  },
  {
    icon: "ph:arrows-clockwise-bold",
    title: "Delivery",
    description:
      "We convert decisions into clear plans, support the people responsible for execution, and adjust as conditions change. Transformation only creates value when it becomes part of how the organisation operates.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Understand the challenge",
    description:
      "We engage the people closest to the work, map how the organisation currently operates, and define what success must look like in commercial and operational terms.",
  },
  {
    number: "02",
    title: "Find the right opportunity",
    description:
      "We combine business judgement, data analysis, and technology insight to identify where change will create the greatest impact and where risk can be managed.",
  },
  {
    number: "03",
    title: "Put the plan into practice",
    description:
      "We work alongside your teams to implement the change, track progress against clear measures, and refine the approach as new information emerges.",
  },
];

const TEAM = [
  {
    name: "Maxwell Bolton",
    role: "Founder",
    image: "/images/team-maxwell.svg",
    bio: "Maxwell founded Arvanto to connect rigorous strategic thinking with the practical work of making change happen. He leads the firm’s business advisory and transformation practice, helping leadership teams move from ambition to executable plans that improve performance and create lasting value.",
  },
  {
    name: "Lydia Kamau",
    role: "Strategy and Transformation",
    image: "/images/team-lydia.svg",
    bio: "Lydia works with executive teams to clarify complex choices and translate strategy into actionable priorities. She specialises in operating model design, transformation planning, and building the shared understanding required for sustained execution.",
  },
  {
    name: "Noah Wekesa",
    role: "Data and AI",
    image: "/images/team-noah.svg",
    bio: "Noah helps organisations extract useful patterns from their data and identify where technology and AI can strengthen decisions or simplify work. He focuses on practical decision intelligence systems that leadership teams can trust and use",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-page text-dark dark:bg-page-dark dark:text-white">
      <PageHero
        eyebrow="About Arvanto"
        title="Business Advisory That Turns Complexity into Opportunity"
        description="We combine rigorous strategy, advanced data intelligence, and practical AI-enabled execution. Arvanto helps organisations make sharper decisions and convert ambition into lasting results."
        images={[
          "/images/page-hero-team.jpg",
          "/images/page-hero-strategy.jpg",
          "/images/page-hero-city.jpg",
          "/images/page-hero-retail.jpg",
        ]}
      />

      <div className="container mx-auto max-w-8xl space-y-20 px-5 py-14 sm:space-y-28 sm:py-20 2xl:px-0">
        <section className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              Our mission
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Bring strategy, data and AI together to create lasting value.
            </h2>
          </div>

          <div className="space-y-5 md:col-span-7">
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Many organisations have ambitious plans, capable people, and abundant data, yet still struggle to
              turn priorities into results. Strategy sits in one place, data in another, and technology initiatives
              move on separate tracks. Leaders are left to connect the pieces themselves.
            </p>
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Arvanto was founded by Maxwell Bolton to close that gap. We provide focused business advisory 
              and strategy consulting that helps leadership teams set clear direction, use evidence effectively, 
              and apply technology and AI where it creates real advantage. We then stay close to the work as 
              teams convert decisions into progress.
            </p>
            <p className="border-l-2 border-primary pl-5 text-base font-medium leading-relaxed text-dark dark:text-white sm:text-lg">
              Good advice should not end with a report. It should equip people to make confident choices 
              and deliver visible improvement in the work they do every day.
            </p>
          </div>
        </section>

        <section aria-labelledby="pillars-heading">
          <div className="mb-8 max-w-3xl sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              What we bring together
            </p>
            <h2
              id="pillars-heading"
              className="mt-3 text-3xl font-bold sm:text-4xl"
            >
              Different strengths. One shared goal.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Each capability is valuable on its own. Combined, they enable an organisation to see 
              what matters, choose a clear path, and make change part of everyday operations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-3xl border border-dark/10 bg-white/70 p-6 dark:border-white/10 dark:bg-white/5 sm:p-7"
              >
                <Icon
                  aria-hidden="true"
                  icon={pillar.icon}
                  className="mb-5 h-8 w-8 text-primary"
                />
                <h3 className="text-xl font-bold">{pillar.title}</h3>
                <p className="mt-3 leading-relaxed text-dark/70 dark:text-white/70">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="approach-heading">
          <div className="mb-8 max-w-3xl sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              How we work
            </p>
            <h2
              id="approach-heading"
              className="mt-3 text-3xl font-bold sm:text-4xl"
            >
              From a hard question to real progress.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Every organisation faces distinct pressures and constraints. 
              We bring a disciplined process and then adapt the work to the 
              people, goals, and realities in front of us.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className="rounded-3xl bg-dark/5 p-6 dark:bg-white/5 sm:p-8"
              >
                <p className="text-4xl font-bold text-primary">{step.number}</p>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-dark/70 dark:text-white/70">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="team-heading">
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
                The people behind the work
              </p>
              <h2
                id="team-heading"
                className="mt-3 text-3xl font-bold sm:text-4xl"
              >
                Meet the team.
              </h2>
            </div>
          </div>

          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {TEAM.map((person) => (
              <article
                key={person.name}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-6 h-48 w-48 overflow-hidden rounded-full bg-dark/5 ring-4 ring-page dark:bg-white/5 dark:ring-page-dark sm:h-64 sm:w-64">
                  <Image
                    src={person.image}
                    alt={`Illustrated portrait of ${person.name}`}
                    fill
                    sizes="(max-width: 768px) 160px, 192px"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold">{person.name}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">
                  {person.role}
                </p>
                <p className="mt-4 max-w-sm leading-relaxed text-dark/70 dark:text-white/70">
                  {person.bio}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-dark px-6 py-10 text-white sm:px-10 sm:py-14 md:px-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
                Start a conversation
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                What are you working through?
              </h2>
              <p className="mt-4 leading-relaxed text-white/75 sm:text-lg">
                Tell us what you are trying to change. Whether you need focused
                business advisory support, strategy consulting, or hands-on
                transformation assistance, we are ready to discuss how Arvanto
                can help.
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
      </div>
    </div>
  );
}
