export function WhoWeAreSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="container relative z-10 mx-auto max-w-8xl px-5 2xl:px-0">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              Who We Are
            </p>
            <h2 className="mt-5 max-w-[13ch] text-3xl font-medium leading-[1.12] text-dark dark:text-white sm:text-4xl lg:text-52">
              A global advisory built for strategy, intelligence, and transformation.
            </h2>
          </div>

          <div className="col-span-12 border-t border-black/10 pt-7 dark:border-white/10 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Arvanto is a global business transformation and value creation advisory founded in Africa. We work with boards and executive teams who need more than traditional consulting — organisations that require rigorous strategy, advanced data and AI capabilities, and disciplined execution under one roof.
            </p>

            <p className="mt-5 text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              What sets us apart is the integration of three strengths rarely found together: deep strategic advisory, quantitative and AI-enabled intelligence, and hands-on transformation support. We do not stop at recommendations. We help clients turn ambition into measurable performance improvement, with a clear focus on lasting results.
            </p>

            <p className="mt-5 border-l-2 border-primary pl-5 text-base font-medium leading-relaxed text-dark dark:text-white sm:text-lg">
              Rooted in Nairobi and operating across Africa, the Middle East, and international markets, we bring global standards with contextual intelligence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
