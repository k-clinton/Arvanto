import { Icon } from "@iconify/react";

interface InsightShareProps {
  slug: string;
  title: string;
}

export function InsightShare({ slug, title }: InsightShareProps) {
  const articleUrl = encodeURIComponent(
    `https://arvantoadvisory.com/insights/${slug}`,
  );
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      label: "LinkedIn",
      icon: "ph:linkedin-logo-fill",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${articleUrl}`,
    },
    {
      label: "Facebook",
      icon: "ph:facebook-logo-fill",
      href: `https://www.facebook.com/sharer/sharer.php?u=${articleUrl}`,
    },
    {
      label: "Twitter",
      icon: "ph:twitter-logo-fill",
      href: `https://twitter.com/intent/tweet?url=${articleUrl}&text=${encodedTitle}`,
    },
  ];

  return (
    <div className="group relative inline-flex">
      <button
        type="button"
        aria-label={`Share ${title}`}
        aria-haspopup="true"
        className="inline-flex items-center gap-2 text-sm font-semibold text-dark/65 transition-colors hover:text-primary focus-visible:text-primary dark:text-white/65"
      >
        <Icon icon="ph:share-network-bold" aria-hidden="true" />
        Share
      </button>
      <div className="invisible absolute bottom-full right-0 z-20 mb-2 flex translate-y-1 gap-1 bg-page p-1 opacity-0 shadow-lg transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 dark:bg-page-dark">
        {shareLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${link.label}`}
            title={link.label}
            className="grid h-9 w-9 place-items-center text-dark/70 transition-colors hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white dark:text-white/70"
          >
            <Icon icon={link.icon} aria-hidden="true" className="text-lg" />
          </a>
        ))}
      </div>
    </div>
  );
}
