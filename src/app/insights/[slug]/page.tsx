import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { InsightShare } from "@/components/common/InsightShare";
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

  const relatedInsights = INSIGHTS.filter((item) => item.id !== article.id);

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
        <aside className="order-2 lg:col-start-1 lg:row-start-1">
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

          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-dark/15 pt-6 dark:border-white/15">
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

          <section className="mt-14 border-t border-dark/15 pt-8 dark:border-white/15">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Keep exploring
            </p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              Related perspectives
            </h2>
            <ul className="mt-6 divide-y divide-dark/15 dark:divide-white/15">
              {relatedInsights.map((related) => (
                <li key={related.id} className="py-5 first:pt-0 last:pb-0">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {related.category}
                  </span>
                  <Link
                    href={`/insights/${related.slug}`}
                    className="mt-2 block text-lg font-semibold leading-snug transition-colors hover:text-primary sm:text-xl"
                  >
                    {related.title}
                  </Link>
                  <p className="mt-2 text-sm leading-6 text-dark/60 dark:text-white/60">
                    {related.excerpt}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
