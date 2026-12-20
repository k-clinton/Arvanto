import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { INSIGHTS } from "@/data/insights";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INSIGHTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Insight Not Found | Arvanto",
      description: "The requested Arvanto insight could not be found.",
      alternates: {
        canonical: `/insights/${slug}`,
      },
    };
  }

  return {
    title: `${article.title} | Arvanto`,
    description: article.excerpt,
    alternates: {
      canonical: `/insights/${article.slug}`,
    },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = INSIGHTS.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedInsights = INSIGHTS.filter((item) => item.id !== article.id);

  return (
    <div className="min-h-screen bg-page text-dark dark:bg-page-dark dark:text-white">
      <header className="container mx-auto max-w-7xl px-5 pb-8 pt-8 sm:pb-12 sm:pt-12">
        <Link
          href="/insights"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-dark/60 transition-colors hover:text-primary dark:text-white/60"
        >
          <Icon icon="ph:arrow-left-bold" aria-hidden="true" />
          All insights
        </Link>

        <div className="mx-auto max-w-5xl">
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary sm:text-sm">
            <span>{article.category}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary/60" />
            <span className="text-dark/55 dark:text-white/55">{article.date}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary/60" />
            <span className="text-dark/55 dark:text-white/55">
              {article.readTime}
            </span>
          </div>
          <h1 className="max-w-5xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
            {article.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-dark/65 dark:text-white/65 sm:text-xl">
            {article.excerpt}
          </p>
          <p className="mt-6 text-sm text-dark/55 dark:text-white/55">
            By <span className="font-semibold text-dark dark:text-white">{article.author}</span>
          </p>
        </div>
      </header>

      <div className="container mx-auto max-w-7xl px-5">
        <div className="relative mx-auto aspect-[16/9] max-w-7xl overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]">
          <Image
            src={article.image}
            alt=""
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-16 pt-10 sm:gap-14 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20 lg:pb-24">
        <article className="order-1 mx-auto w-full max-w-3xl">
          <div className="space-y-10 sm:space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="mb-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="space-y-5 text-base leading-8 text-dark/75 dark:text-white/75 sm:text-lg">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.quote && (
                  <blockquote className="my-8 border-l-4 border-primary bg-white/45 px-6 py-6 text-xl font-medium leading-relaxed text-dark dark:bg-white/[0.04] dark:text-white sm:px-8 sm:py-8 sm:text-2xl">
                    <Icon
                      icon="ph:quotes-fill"
                      aria-hidden="true"
                      className="mb-3 text-2xl text-primary"
                    />
                    {section.quote}
                  </blockquote>
                )}

                {section.points && (
                  <ul className="mt-6 space-y-3">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-base leading-7 text-dark/75 dark:text-white/75 sm:text-lg"
                      >
                        <Icon
                          icon="ph:check-circle-fill"
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-lg text-primary"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-dark/10 pt-6 dark:border-white/10">
            <span className="rounded-full bg-white/55 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-dark/60 dark:bg-white/[0.06] dark:text-white/60">
              {article.category}
            </span>
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 text-sm font-semibold text-dark transition-colors hover:text-primary dark:text-white"
            >
              Discuss this with our team
              <Icon icon="ph:arrow-up-right-bold" aria-hidden="true" />
            </Link>
          </div>
        </article>

        <aside className="order-2 space-y-6 lg:pt-1">
          <section className="rounded-3xl border border-dark/10 bg-white/50 p-6 dark:border-white/10 dark:bg-white/[0.04] lg:sticky lg:top-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Briefing details
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-dark/50 dark:text-white/50">Published</dt>
                <dd className="mt-1 font-semibold">{article.date}</dd>
              </div>
              <div>
                <dt className="text-dark/50 dark:text-white/50">Reading time</dt>
                <dd className="mt-1 font-semibold">{article.readTime}</dd>
              </div>
              <div>
                <dt className="text-dark/50 dark:text-white/50">Author</dt>
                <dd className="mt-1 font-semibold">{article.author}</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-dark/10 pt-5 dark:border-white/10">
              <p className="text-sm leading-6 text-dark/65 dark:text-white/65">
                Arvanto helps leaders turn complex challenges into focused,
                measurable action.
              </p>
              <Link
                href="/contactus"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                Connect with us
                <Icon icon="ph:arrow-right-bold" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </aside>
      </div>

      <section className="border-t border-dark/10 bg-white/25 py-12 dark:border-white/10 dark:bg-white/[0.02] sm:py-16">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Keep exploring
              </p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                Related perspectives
              </h2>
            </div>
            <Link
              href="/insights"
              className="hidden items-center gap-2 text-sm font-semibold hover:text-primary sm:inline-flex"
            >
              All insights
              <Icon icon="ph:arrow-right-bold" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {relatedInsights.map((related) => (
              <Link
                key={related.id}
                href={`/insights/${related.slug}`}
                className="group flex gap-5 rounded-3xl border border-dark/10 bg-page/70 p-4 transition-colors hover:border-primary/40 dark:border-white/10 dark:bg-page-dark/70 sm:p-5"
              >
                <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-32">
                  <Image
                    src={related.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 96px, 128px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="flex flex-col justify-center">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {related.category}
                  </span>
                  <span className="mt-2 text-base font-semibold leading-snug transition-colors group-hover:text-primary sm:text-lg">
                    {related.title}
                  </span>
                  <span className="mt-2 text-xs text-dark/50 dark:text-white/50">
                    {related.readTime}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
