import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { INSIGHTS } from "@/data/insights";

export const metadata: Metadata = {
  title: "Business Strategy, AI & Transformation Insights | Arvanto",
  description:
    "Read Arvanto insights and practical perspectives on business strategy, artificial intelligence, data intelligence, risk management, and transformation.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsPage() {
  const categories = [...new Set(INSIGHTS.map((insight) => insight.category))];

  return (
    <div className="min-h-screen bg-page text-dark dark:bg-page-dark dark:text-white">
      <header className="container mx-auto max-w-7xl px-5 pb-10 pt-12 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
        <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-primary">
          <Icon icon="ph:newspaper-clipping-bold" aria-hidden="true" />
          Arvanto research & briefings
        </p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
          Insights for decisions that move business forward.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-dark/65 dark:text-white/65 sm:text-lg">
          Clear perspectives on strategy, technology and performance to help
          leaders navigate complexity with confidence.
        </p>
      </header>

      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-16 sm:gap-14 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16 lg:pb-24">
        <section
          aria-label="Latest insights"
          className="order-1 lg:col-start-2 lg:row-start-1"
        >
          <div className="mb-7 flex items-end justify-between border-b border-dark/15 pb-4 dark:border-white/15">
            <h2 className="text-xl font-semibold sm:text-2xl">
              Latest perspectives
            </h2>
            <span className="text-sm text-dark/55 dark:text-white/55">
              {INSIGHTS.length} briefings
            </span>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {INSIGHTS.map((insight, index) => (
              <article
                key={insight.id}
                className="group grid overflow-hidden rounded-[1.75rem] border border-dark/10 bg-white/45 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-[0.92fr_1.08fr]"
              >
                <Link
                  href={`/insights/${insight.slug}`}
                  className="relative block min-h-60 overflow-hidden sm:min-h-[340px]"
                  aria-label={`Read ${insight.title}`}
                >
                  <Image
                    src={insight.image}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-page px-4 py-2 text-xs font-semibold text-dark shadow-sm dark:bg-page-dark dark:text-white">
                    {insight.date}
                  </span>
                </Link>

                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    <span>{insight.category}</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary/60" />
                    <span className="text-dark/50 dark:text-white/50">
                      {insight.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
                    <Link href={`/insights/${insight.slug}`}>
                      {insight.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-dark/65 dark:text-white/65 sm:text-base">
                    {insight.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-dark/10 pt-5 dark:border-white/10">
                    <span className="text-xs text-dark/55 dark:text-white/55">
                      By {insight.author}
                    </span>
                    <Link
                      href={`/insights/${insight.slug}`}
                      className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-dark transition-colors hover:text-primary dark:text-white"
                    >
                      Read briefing
                      <Icon
                        icon="ph:arrow-up-right-bold"
                        aria-hidden="true"
                        className="text-primary"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="order-2 space-y-6 lg:col-start-1 lg:row-start-1">
          <section className="rounded-3xl border border-dark/10 bg-white/50 p-6 dark:border-white/10 dark:bg-white/[0.04]">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              The Arvanto view
            </p>
            <h2 className="mt-3 text-xl font-semibold">Ideas into action</h2>
            <p className="mt-3 text-sm leading-6 text-dark/65 dark:text-white/65">
              Practical thinking for leaders building resilient organisations,
              adopting technology and turning strategy into measurable progress.
            </p>
          </section>

          <section className="rounded-3xl border border-dark/10 bg-white/50 p-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h2 className="text-lg font-semibold">Topics</h2>
            <ul className="mt-4 space-y-3">
              {categories.map((category) => {
                const count = INSIGHTS.filter(
                  (insight) => insight.category === category,
                ).length;

                return (
                  <li
                    key={category}
                    className="flex items-center justify-between gap-3 border-b border-dark/10 pb-3 text-sm last:border-0 last:pb-0 dark:border-white/10"
                  >
                    <span>{category}</span>
                    <span className="text-xs text-dark/45 dark:text-white/45">
                      {count.toString().padStart(2, "0")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-3xl border border-dark/10 bg-white/50 p-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h2 className="text-lg font-semibold">Recent briefings</h2>
            <ul className="mt-4 space-y-4">
              {INSIGHTS.map((insight) => (
                <li key={insight.id}>
                  <Link
                    href={`/insights/${insight.slug}`}
                    className="group flex gap-4"
                  >
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={insight.image}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-wider text-dark/50 dark:text-white/50">
                        {insight.date}
                      </span>
                      <span className="mt-1 block text-sm font-semibold leading-snug transition-colors group-hover:text-primary">
                        {insight.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <Link
            href="/contactus"
            className="group flex items-center justify-between gap-4 rounded-3xl bg-dark p-6 text-white transition-colors hover:bg-primary dark:bg-white dark:text-dark dark:hover:bg-primary dark:hover:text-white"
          >
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/65 dark:text-dark/60">
                Continue the conversation
              </span>
              <span className="mt-2 block text-lg font-semibold">
                Talk with our team
              </span>
            </span>
            <Icon
              icon="ph:arrow-up-right-bold"
              aria-hidden="true"
              className="shrink-0 text-xl"
            />
          </Link>
        </aside>
      </div>
    </div>
  );
}
