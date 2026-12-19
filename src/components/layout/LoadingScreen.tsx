export function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[100] min-h-screen overflow-y-auto bg-page text-dark dark:bg-page-dark dark:text-white"
      role="status"
      aria-label="Loading Arvanto"
    >
      <span className="sr-only">Loading content</span>
      <div
        className="mx-auto w-full max-w-7xl px-5 py-8 sm:py-12"
        aria-hidden="true"
      >
        <div className="mb-12 flex items-center justify-between">
          <div className="h-8 w-32 motion-safe:animate-pulse rounded bg-dark/10 dark:bg-white/10" />
          <div className="hidden gap-6 sm:flex">
            <div className="h-4 w-16 motion-safe:animate-pulse rounded bg-dark/10 dark:bg-white/10" />
            <div className="h-4 w-20 motion-safe:animate-pulse rounded bg-dark/10 dark:bg-white/10" />
            <div className="h-4 w-16 motion-safe:animate-pulse rounded bg-dark/10 dark:bg-white/10" />
          </div>
          <div className="h-9 w-24 motion-safe:animate-pulse rounded-full bg-dark/10 dark:bg-white/10" />
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="h-64 motion-safe:animate-pulse rounded-2xl bg-dark/5 dark:bg-white/5 sm:h-96" />
          <div className="flex flex-col gap-5">
            <div className="h-4 w-40 motion-safe:animate-pulse rounded bg-dark/10 dark:bg-white/10" />
            <div className="h-10 w-full motion-safe:animate-pulse rounded bg-dark/10 dark:bg-white/10" />
            <div className="h-4 w-48 motion-safe:animate-pulse rounded bg-dark/10 dark:bg-white/10" />
            <div className="mt-3 space-y-3">
              <div className="h-4 w-full motion-safe:animate-pulse rounded bg-dark/5 dark:bg-white/5" />
              <div className="h-4 w-full motion-safe:animate-pulse rounded bg-dark/5 dark:bg-white/5" />
              <div className="h-4 w-4/5 motion-safe:animate-pulse rounded bg-dark/5 dark:bg-white/5" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div className="h-12 motion-safe:animate-pulse rounded-lg bg-dark/5 dark:bg-white/5" />
              <div className="h-12 motion-safe:animate-pulse rounded-lg bg-dark/5 dark:bg-white/5" />
              <div className="h-12 motion-safe:animate-pulse rounded-lg bg-dark/5 dark:bg-white/5" />
              <div className="h-12 motion-safe:animate-pulse rounded-lg bg-dark/5 dark:bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
