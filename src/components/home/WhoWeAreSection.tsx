export function WhoWeAreSection() {
  return (
    <section className="relative overflow-hidden py-8 sm:py-12">
      <div className="container relative z-10 mx-auto max-w-8xl px-5 2xl:px-0">
        <div className="grid grid-cols-12 gap-8 lg:gap-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">
              <span className="h-px w-8 bg-primary" aria-hidden="true" />
              Who We Are
            </p>
            <h2 className="mt-5 max-w-[13ch] text-3xl font-medium leading-[1.12] text-dark dark:text-white sm:text-4xl lg:text-52">
              A global advisory built for strategy, intelligence, and transformation.
            </h2>
          </div>

          <div className="col-span-12 border-t border-black/10 pt-7 dark:border-white/10 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Arvanto is a business advisory and value creation consultancy
              founded in Nairobi, Kenya, serving organisations across East
              Africa and international markets. We help boards and executive
              teams connect corporate strategy with data, AI, and disciplined
              business transformation.
            </p>

            <p className="mt-5 text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
              Our strategy consulting, AI strategy and implementation, data
              and decision intelligence, quantitative risk, and hands-on
              transformation support work together to create lasting value. We
              do not stop at recommendations; we help clients turn ambition
              into measurable performance improvement.
            </p>

            <p className="mt-5 border-l-2 border-primary pl-5 text-base font-medium leading-relaxed text-dark dark:text-white sm:text-lg">
              Rooted in Nairobi, we bring global standards and contextual
              intelligence to organisations across Kenya, East Africa, and
              international markets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
