import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { PageHero } from "@/components/common/PageHero";

const PILLARS = [
  {
    icon: "ph:compass-tool-bold",
    title: "Strategy",
    description:
      "Choose a clear direction, focus on the priorities that matter, and help people understand what comes next.",
  },
  {
    icon: "ph:chart-line-up-bold",
    title: "Data and intelligence",
    description:
      "Make information useful. Find the signals that answer important questions and support better decisions.",
  },
  {
    icon: "ph:brain-bold",
    title: "AI and technology",
    description:
      "Find practical ways for technology and AI to improve decisions, simplify work, or open up new possibilities.",
  },
  {
    icon: "ph:arrows-clockwise-bold",
    title: "Delivery",
    description:
      "Turn decisions into clear plans, support the people doing the work, and adjust as needs change.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Understand the challenge",
    description:
      "We listen to the people closest to the work, learn how the organization operates, and agree on what success should look like.",
  },
  {
    number: "02",
    title: "Find the right opportunity",
    description:
      "We bring business knowledge, data and technology together to identify where a change can make the greatest difference.",
  },
  {
    number: "03",
    title: "Put the plan into practice",
    description:
      "We work with your team to make the change real, keep track of progress, and learn what needs to happen next.",
  },
];

const TEAM = [
  {
    name: "Maxwell Bolton",
    role: "Founder",
    image: "/images/team-maxwell.svg",
    bio: "Maxwell founded Arvanto to connect strategic thinking with the work of making change happen. He believes advice matters most when people can use it to make better decisions and improve the way work gets done.",
  },
  {
    name: "Lydia Kamau",
    role: "Strategy and Transformation",
    image: "/images/team-lydia.svg",
    bio: "Lydia helps leadership teams make complex choices clearer. She focuses on practical priorities, sound planning, and giving people a shared sense of what comes next.",
  },
  {
    name: "Noah Wekesa",
    role: "Data and AI",
    image: "/images/team-noah.svg",
    bio: "Noah helps teams find useful patterns in their data and decide where technology can support stronger decisions or simpler ways of working.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-page text-dark dark:bg-page-dark dark:text-white">
      <PageHero
        eyebrow="About Arvanto"
        title="Turning Complexity into Opportunity."
        description="We bring strategy, data and AI together with practical support, helping organizations make better decisions and create lasting value."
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
              Organizations can have ambitious plans, capable people, and
              plenty of data, yet still struggle to turn priorities into
              results. Often, the pieces sit with different teams and advisers,
              leaving leaders to join them up.
            </p>
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Arvanto was founded by Maxwell Bolton to bring those pieces
              together. We help leaders set a clear direction, use evidence
              well, and find practical ways for technology and AI to help.
              Then we stay close to the work as teams put decisions into
              practice.
            </p>
            <p className="border-l-2 border-primary pl-5 text-base font-medium leading-relaxed text-dark dark:text-white sm:text-lg">
              Good advice should not end with a report. It should help people
              make confident choices and see progress in the work they do.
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
              Each strength is useful on its own. Together, they help an
              organization see what matters, choose a way forward, and make
              change part of everyday work.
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
              Every organization has its own needs. We bring a clear process,
              then shape the work around the people, pressures, and goals in
              front of us.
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
            <p className="max-w-xl rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm leading-relaxed text-dark/70 dark:text-white/70">
              Maxwell&apos;s name and founder role are confirmed. The other
              profiles and all three illustrated portraits are draft
              placeholders to replace before publishing.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {TEAM.map((person) => (
              <article
                key={person.name}
                className="overflow-hidden rounded-3xl border border-dark/10 bg-white/70 dark:border-white/10 dark:bg-white/5"
              >
                <div className="relative aspect-[4/3] bg-dark/5 dark:bg-white/5">
                  <Image
                    src={person.image}
                    alt={`Illustrated portrait of ${person.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold">{person.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    {person.role}
                  </p>
                  <p className="mt-4 leading-relaxed text-dark/70 dark:text-white/70">
                    {person.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-dark px-6 py-10 text-white sm:px-10 sm:py-14 md:px-14">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
              Start a conversation
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              What are you working through?
            </h2>
            <p className="mt-4 leading-relaxed text-white/75 sm:text-lg">
              Tell us what you are trying to change. We would be glad to hear
              about it.
            </p>
            <Link
              href="/contactus"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-dark"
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
