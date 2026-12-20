import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { InsightShare } from "@/components/common/InsightShare";
import { PageHero } from "@/components/common/PageHero";
import { InsightsSidebar } from "@/components/insights/InsightsSidebar";
import { INSIGHTS } from "@/data/insights";

export const metadata: Metadata = {
  title: "Business Strategy, AI & Transformation Insights | Arvanto",
  description:
    "Read Arvanto insights and practical perspectives on business strategy, artificial intelligence, data intelligence, risk management, and transformation.",
  alternates: {
    canonical: "/insights",
  },
};

interface InsightsPageProps {
  searchParams: Promise<{
    search?: string | string[];
    category?: string | string[];
  }>;
}

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function InsightsPage({
  searchParams,
}: InsightsPageProps) {
  const params = await searchParams;
  const searchTerm = firstValue(params.search).trim();
  const selectedCategory = firstValue(params.category);
  const categories = [...new Set(INSIGHTS.map((insight) => insight.category))];
  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "";
  const normalizedSearch = searchTerm.toLowerCase();
  const searchTokens = normalizedSearch.split(/\s+/).filter(Boolean);

  const visibleInsights = INSIGHTS.filter((insight) => {
    const matchesCategory =
      !activeCategory || insight.category === activeCategory;
    const searchableText = [
      insight.title,
      insight.excerpt,
      insight.category,
      ...insight.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        section.quote ?? "",
        ...(section.points ?? []),
      ]),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchTokens.every((token) =>
      token === "ai"
        ? /\bai\b/.test(searchableText)
        : searchableText.includes(token),
    );

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-page text-dark dark:bg-page-dark dark:text-white">
      <PageHero
        eyebrow="Arvanto Research & Briefings"
        title="Insights & Thought Leadership"
        description="Executive perspectives on corporate strategy, artificial intelligence implementation, quantitative risk management, and operating model redesign."
        images={[
          "/images/page-hero-technology.jpg",
          "/images/page-hero-strategy.jpg",
          "/images/page-hero-finance.jpg",
          "/images/page-hero-city.jpg",
        ]}
      />

      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pb-16 pt-12 sm:gap-16 sm:pt-16 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-20 lg:pb-24">
        <section
          aria-label="Insight articles"
          className="order-1 lg:col-start-2 lg:row-start-1"
        >
          <div className="mb-9 flex items-end justify-between gap-4 border-b border-dark/15 pb-4 dark:border-white/15">
            <h2 className="text-xl font-semibold sm:text-2xl">
              {searchTerm || activeCategory ? "Search results" : "Latest posts"}
            </h2>
            <span className="text-sm text-dark/55 dark:text-white/55">
              {visibleInsights.length}{" "}
              {visibleInsights.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {visibleInsights.length > 0 ? (
            <div>
              {visibleInsights.map((insight, index) => (
                <article
                  key={insight.id}
                  className="group mb-12 border-b border-dark/15 pb-10 last:mb-0 last:border-0 last:pb-0 dark:border-white/15 sm:mb-16 sm:pb-14"
                >
                  <Link
                    href={`/insights/${insight.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden"
                    aria-label={`Read ${insight.title}`}
                  >
                    <Image
                      src={insight.image}
                      alt=""
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 75vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                    <span className="absolute left-0 top-0 flex min-w-16 flex-col items-center bg-dark/80 px-3 py-2 text-white">
                      <span className="text-lg font-semibold leading-none">
                        {insight.date.split(" ")[1]?.replace(",", "")}
                      </span>
                      <span className="mt-1 text-[11px] uppercase tracking-wider">
                        {insight.date.split(" ")[0]}
                      </span>
                    </span>
                  </Link>

                  <div className="pt-6 sm:pt-8">
                    <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      <span>{insight.category}</span>
                      <span aria-hidden="true">/</span>
                      <span>{insight.readTime}</span>
                    </div>
                    <h2 className="max-w-3xl text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
                      <Link href={`/insights/${insight.slug}`}>
                        {insight.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-dark/70 dark:text-white/70 sm:text-base">
                      {insight.excerpt}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-dark/55 dark:text-white/55">
                        By {insight.author}
                      </span>
                      <div className="flex items-center gap-6">
                        <Link
                          href={`/insights/${insight.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-dark transition-colors hover:text-primary dark:text-white"
                        >
                          Read more
                          <Icon
                            icon="ph:arrow-right-bold"
                            aria-hidden="true"
                          />
                        </Link>
                        <InsightShare
                          slug={insight.slug}
                          title={insight.title}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-12">
              <p className="text-lg font-semibold">No insights found.</p>
              <p className="mt-2 text-sm text-dark/60 dark:text-white/60">
                Try another search term or browse all of our latest posts.
              </p>
              <Link
                href="/insights"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                Clear search
                <Icon icon="ph:arrow-right-bold" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>

        <aside className="order-2 lg:col-start-1 lg:row-start-1">
          <InsightsSidebar
            searchTerm={searchTerm}
            activeCategory={activeCategory}
          />
        </aside>
      </div>
    </div>
  );
}
