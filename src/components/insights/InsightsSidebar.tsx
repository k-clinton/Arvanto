import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { INSIGHTS } from "@/data/insights";

interface InsightsSidebarProps {
  searchTerm?: string;
  activeCategory?: string;
}

const TAGS = [
  "AI",
  "Strategy",
  "Transformation",
  "Risk",
  "Operating model",
  "East African",
];

export function InsightsSidebar({
  searchTerm = "",
  activeCategory = "",
}: InsightsSidebarProps) {
  const categories = [...new Set(INSIGHTS.map((insight) => insight.category))];

  return (
    <div className="space-y-9">
      <section aria-labelledby="insight-search-title">
        <h2
          id="insight-search-title"
          className="mb-4 border-b border-dark/15 pb-3 text-sm font-semibold uppercase tracking-[0.12em] dark:border-white/15"
        >
          Search
        </h2>
        <form action="/insights" role="search" className="relative">
          <input
            type="search"
            name="search"
            defaultValue={searchTerm}
            placeholder="Search insights..."
            aria-label="Search insights"
            className="w-full border-b border-dark/25 bg-transparent py-3 pr-10 text-sm outline-none placeholder:text-dark/45 focus:border-primary dark:border-white/25 dark:placeholder:text-white/45"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-dark/60 transition-colors hover:text-primary dark:text-white/60"
          >
            <Icon icon="ph:magnifying-glass-bold" aria-hidden="true" />
          </button>
        </form>
      </section>

      <section aria-labelledby="insight-categories-title">
        <h2
          id="insight-categories-title"
          className="mb-4 border-b border-dark/15 pb-3 text-sm font-semibold uppercase tracking-[0.12em] dark:border-white/15"
        >
          Categories
        </h2>
        <ul className="space-y-3 text-sm">
          <li>
            <Link
              href="/insights"
              className={`transition-colors hover:text-primary ${
                !activeCategory ? "font-semibold text-primary" : ""
              }`}
            >
              All categories
            </Link>
          </li>
          {categories.map((category) => {
            const count = INSIGHTS.filter(
              (insight) => insight.category === category,
            ).length;

            return (
              <li
                key={category}
                className="flex items-center justify-between gap-3"
              >
                <Link
                  href={`/insights?category=${encodeURIComponent(category)}`}
                  aria-current={
                    activeCategory === category ? "page" : undefined
                  }
                  className={`transition-colors hover:text-primary ${
                    activeCategory === category
                      ? "font-semibold text-primary"
                      : ""
                  }`}
                >
                  {category}
                </Link>
                <span className="text-xs text-dark/45 dark:text-white/45">
                  ({count})
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="insight-recent-title">
        <h2
          id="insight-recent-title"
          className="mb-5 border-b border-dark/15 pb-3 text-sm font-semibold uppercase tracking-[0.12em] dark:border-white/15"
        >
          Latest posts
        </h2>
        <ul className="space-y-5">
          {INSIGHTS.map((insight) => (
            <li key={insight.id}>
              <Link
                href={`/insights/${insight.slug}`}
                className="group flex gap-4"
              >
                <span className="relative h-[72px] w-[82px] shrink-0 overflow-hidden">
                  <Image
                    src={insight.image}
                    alt=""
                    fill
                    sizes="82px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span>
                  <span className="block text-[11px] text-dark/50 dark:text-white/50">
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

      <section aria-labelledby="insight-instagram-title">
        <h2
          id="insight-instagram-title"
          className="mb-4 border-b border-dark/15 pb-3 text-sm font-semibold uppercase tracking-[0.12em] dark:border-white/15"
        >
          Instagram
        </h2>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/images/insights/sidebar-instagram.jpg"
            alt="Laptop, smartphone and stylus arranged on a desk."
            fill
            sizes="(max-width: 1024px) 100vw, 270px"
            className="object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="insight-tags-title">
        <h2
          id="insight-tags-title"
          className="mb-4 border-b border-dark/15 pb-3 text-sm font-semibold uppercase tracking-[0.12em] dark:border-white/15"
        >
          Tags
        </h2>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {TAGS.map((tag) => (
            <Link
              key={tag}
              href={`/insights?search=${encodeURIComponent(tag)}`}
              className="text-sm text-dark/65 transition-colors hover:text-primary dark:text-white/65"
            >
              {tag}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
