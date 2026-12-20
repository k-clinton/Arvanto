import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { InsightShare } from "@/components/common/InsightShare";
import { InsightCommentForm } from "@/components/insights/InsightCommentForm";
import { InsightsSidebar } from "@/components/insights/InsightsSidebar";
import { PageHero } from "@/components/common/PageHero";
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

  const relatedInsights = INSIGHTS.filter(
    (item) => item.id !== article.id,
  ).slice(0, 2);
  const articleIndex = INSIGHTS.findIndex((item) => item.id === article.id);
  const previousInsight = INSIGHTS[articleIndex + 1];
  const nextInsight = INSIGHTS[articleIndex - 1];

  return (
    <div className="min-h-screen bg-page text-dark dark:bg-page-dark dark:text-white">
      <PageHero
        backLink={{ href: "/insights", label: "Back to Insights" }}
        eyebrow={article.category}
        title={article.title}
        titleClassName="max-w-5xl text-3xl sm:text-4xl md:text-5xl"
        description={article.excerpt}
        images={[
          article.image,
          "/images/page-hero-city.jpg",
          "/images/page-hero-strategy.jpg",
          "/images/page-hero-team.jpg",
        ]}
      >
        <p className="mt-5 text-xs text-white/75 sm:text-sm">
          Published on {article.date} • {article.readTime} • By {article.author}
        </p>
      </PageHero>

      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-16 pt-10 sm:gap-14 sm:pt-14 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-20 lg:pb-24">
        <aside className="order-2 lg:sticky lg:top-[118px] lg:col-start-1 lg:row-start-1 lg:self-start">
          <InsightsSidebar />
        </aside>

        <article className="order-1 min-w-0 lg:col-start-2 lg:row-start-1">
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
                  <blockquote className="my-8 border-l-4 border-primary pl-6 text-xl font-medium italic leading-relaxed text-dark/80 dark:text-white/80 sm:my-10 sm:pl-8 sm:text-2xl">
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

                {section.images && (
                  <figure
                    className={`my-8 sm:my-10 ${
                      section.images.length > 1
                        ? "grid grid-cols-2 gap-3 sm:gap-4"
                        : ""
                    }`}
                  >
                    {section.images.map((image) => (
                      <Image
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(max-width: 1024px) 50vw, 37vw"
                        className="block h-auto w-full"
                      />
                    ))}
                  </figure>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
            <span className="text-sm font-semibold text-primary">
              {article.category}
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <InsightShare slug={article.slug} title={article.title} />
              <Link
                href="/contactus"
                className="inline-flex items-center gap-2 text-sm font-semibold text-dark transition-colors hover:text-primary dark:text-white"
              >
                Discuss this with our team
                <Icon icon="ph:arrow-up-right-bold" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <nav
            aria-label="Article navigation"
            className="mt-14 grid grid-cols-2 gap-6"
          >
            {previousInsight ? (
              <Link
                href={`/insights/${previousInsight.slug}`}
                className="group flex items-center gap-3 py-3 text-left transition-colors hover:text-primary"
              >
                <Icon
                  icon="ph:arrow-left-bold"
                  aria-hidden="true"
                  className="shrink-0 text-lg"
                />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-dark/50 dark:text-white/50">
                    Previous article
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug group-hover:text-primary">
                    {previousInsight.title}
                  </span>
                </span>
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="flex items-center gap-3 py-3 text-left opacity-35"
              >
                <Icon
                  icon="ph:arrow-left-bold"
                  aria-hidden="true"
                  className="shrink-0 text-lg"
                />
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider">
                    Previous article
                  </span>
                  <span className="mt-1 block text-sm">No older article</span>
                </span>
              </span>
            )}
            {nextInsight ? (
              <Link
                href={`/insights/${nextInsight.slug}`}
                className="group flex items-center justify-end gap-3 py-3 text-right transition-colors hover:text-primary"
              >
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-dark/50 dark:text-white/50">
                    Next article
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug group-hover:text-primary">
                    {nextInsight.title}
                  </span>
                </span>
                <Icon
                  icon="ph:arrow-right-bold"
                  aria-hidden="true"
                  className="shrink-0 text-lg"
                />
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="flex items-center justify-end gap-3 py-3 text-right opacity-35"
              >
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider">
                    Next article
                  </span>
                  <span className="mt-1 block text-sm">No newer article</span>
                </span>
                <Icon
                  icon="ph:arrow-right-bold"
                  aria-hidden="true"
                  className="shrink-0 text-lg"
                />
              </span>
            )}
          </nav>

          <section
            aria-labelledby="insight-comments-title"
            className="mt-14 bg-white/45 p-6 dark:bg-white/[0.04] sm:p-8"
          >
            <h2
              id="insight-comments-title"
              className="text-2xl font-semibold sm:text-3xl"
            >
              Comments
            </h2>
            <p className="mt-3 text-sm text-dark/65 dark:text-white/65">
              No comments yet. Share your perspective on this article.
            </p>
            <h3 className="mt-8 text-lg font-semibold">Leave a comment</h3>
            <InsightCommentForm articleTitle={article.title} />
          </section>

          <section className="mt-16">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              More to explore
            </p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              You may also like
            </h2>
            <div className="mt-7 grid gap-8 sm:grid-cols-2">
              {relatedInsights.map((related) => (
                <article key={related.id} className="group">
                  <Link
                    href={`/insights/${related.slug}`}
                    className="block"
                    aria-label={`Read ${related.title}`}
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={related.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 40vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    </span>
                    <span className="mt-4 block text-xs font-semibold uppercase tracking-wider text-primary">
                      {related.category} · {related.date}
                    </span>
                    <span className="mt-2 block text-lg font-semibold leading-snug transition-colors group-hover:text-primary sm:text-xl">
                      {related.title}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                      Read more
                      <Icon
                        icon="ph:arrow-right-bold"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
