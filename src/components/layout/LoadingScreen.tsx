export function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-page-dark text-white"
      role="status"
      aria-label="Loading Arvanto"
    >
      <span className="sr-only">Loading content</span>

      <div className="mx-auto max-w-8xl px-5 pb-5 pt-4 sm:px-8 sm:pb-8 sm:pt-5 2xl:px-0">
        <div
          className="mb-3 flex h-5 items-center justify-between"
          aria-hidden="true"
        >
          <div className="h-2 w-32 motion-safe:animate-pulse rounded-full bg-white/15" />
          <div className="hidden h-2 w-40 motion-safe:animate-pulse rounded-full bg-white/15 sm:block" />
        </div>

        <div
          className="flex h-[62px] items-center justify-between rounded-full border border-white/10 bg-white/[0.06] px-5 backdrop-blur-md motion-safe:animate-pulse sm:h-[76px] sm:px-7"
          aria-hidden="true"
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-white/20" />
            <div className="h-4 w-24 rounded-full bg-white/20" />
          </div>
          <div className="h-9 w-20 rounded-full border border-white/20 bg-white/10 sm:w-24" />
        </div>

        <main
          className="relative isolate mt-5 flex min-h-[calc(100svh-10rem)] flex-col justify-center overflow-hidden rounded-[1.75rem] border border-white/[0.06] bg-gradient-to-br from-[#0b2936] via-[#071f2c] to-[#051720] sm:min-h-[calc(100svh-12rem)] sm:rounded-[2rem]"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-skyblue/10 blur-3xl" />
            <div className="absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-page-dark/60 via-transparent to-transparent" />
          </div>

          <div className="relative w-full max-w-3xl px-6 pb-56 pt-12 sm:px-12 sm:pb-56 sm:pt-16 lg:px-20">
            <div className="mb-6 h-3 w-52 motion-safe:animate-pulse rounded-full bg-primary/45 sm:w-64" />
            <div className="space-y-3">
              <div className="h-9 w-full max-w-[34rem] motion-safe:animate-pulse rounded-lg bg-white/25 sm:h-12" />
              <div className="h-9 w-4/5 max-w-[28rem] motion-safe:animate-pulse rounded-lg bg-white/15 sm:h-12" />
            </div>
            <div className="mt-6 max-w-xl space-y-3">
              <div className="h-3 w-full motion-safe:animate-pulse rounded-full bg-white/15 sm:h-4" />
              <div className="h-3 w-full motion-safe:animate-pulse rounded-full bg-white/15 sm:h-4" />
              <div className="h-3 w-4/5 motion-safe:animate-pulse rounded-full bg-white/15 sm:h-4" />
            </div>
            <div className="mt-8 flex gap-3">
              <div className="h-11 w-32 motion-safe:animate-pulse rounded-full bg-white/90 sm:w-36" />
              <div className="h-11 w-40 motion-safe:animate-pulse rounded-full border border-white/30 bg-white/5 sm:w-44" />
            </div>
          </div>

          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-dark/5 bg-white p-4 shadow-2xl shadow-black/20 dark:border-white/10 dark:bg-dark sm:inset-x-8 sm:bottom-8 sm:p-6 lg:inset-x-12">
            <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-dark/10 md:dark:divide-white/10">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 md:px-5 first:md:pl-0 last:md:pr-0"
                >
                  <div className="h-9 w-9 shrink-0 motion-safe:animate-pulse rounded-full bg-primary/15 sm:h-10 sm:w-10" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="h-3 w-4/5 motion-safe:animate-pulse rounded-full bg-dark/15 dark:bg-white/15" />
                    <div className="h-2.5 w-3/5 motion-safe:animate-pulse rounded-full bg-dark/10 dark:bg-white/10" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
