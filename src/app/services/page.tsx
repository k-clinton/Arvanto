import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { CAPABILITIES } from "@/data/capabilities";
import { PageHero } from "@/components/common/PageHero";

export const metadata: Metadata = {
  title: "Business Advisory & Consultancy Services | Arvanto",
  description:
    "Arvanto delivers business advisory and consultancy services across strategy & growth, AI & technology, data intelligence, risk, transformation, and tax. End-to-end execution for C-suite leaders.",
  alternates: {
    canonical: "/services",
  },
};

const SERVICE_FAQS = [
  {
    question: "What does a business advisory firm do?",
    answer: (
      <>
        A business advisory firm partners with leadership teams to diagnose
        challenges, design strategies, and support execution across growth,
        operations, technology, risk, and performance. Arvanto combines
        traditional consultancy depth with AI, data, and quantitative
        capabilities.
      </>
    ),
  },
  {
    question: "How is Arvanto different from traditional management consulting?",
    answer: (
      <>
        We integrate strategy, artificial intelligence, data intelligence,
        risk, transformation, and tax advisory under one roof, with a strong
        emphasis on end-to-end execution rather than recommendations alone.
      </>
    ),
  },
  {
    question: "Which industries do you serve?",
    answer: (
      <>
        We work across multiple sectors. See our{" "}
        <Link href="/industries" className="font-semibold text-primary hover:underline">
          Industries
        </Link>{" "}
        page for current focus areas, or{" "}
        <Link href="/contactus" className="font-semibold text-primary hover:underline">
          contact us
        </Link>{" "}
        to discuss your specific context.
      </>
    ),
  },
  {
    question: "Do you work with clients outside Kenya?",
    answer: (
      <>
        Yes. While we have a base in Nairobi, we support clients through global
        operational hubs and remote engagement models.
      </>
    ),
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-page dark:bg-page-dark text-dark dark:text-white">
      <PageHero
        eyebrow="Arvanto Capabilities"
        title="Business Advisory & Consultancy Services"
        description="Arvanto is a business advisory and consultancy firm that combines strategy, artificial intelligence, data intelligence, risk, and transformation to help organizations create lasting value. Our six core practices deliver end-to-end execution for boards and C-suite teams."
        images={[
          "/images/page-hero-city.jpg",
          "/images/page-hero-strategy.jpg",
          "/images/page-hero-finance.jpg",
          "/images/page-hero-team.jpg",
        ]}
      />

      <section className="relative overflow-hidden py-8 sm:py-12">
        <div className="container relative z-10 mx-auto max-w-8xl px-5 2xl:px-0">
          <div className="grid grid-cols-12 gap-8 lg:gap-10">
            <div className="col-span-12 lg:col-span-4">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">
                <span className="h-px w-8 bg-primary" aria-hidden="true" />
                Our Services
              </p>
              <h2 className="mt-5 max-w-[13ch] text-3xl font-medium leading-[1.12] text-dark dark:text-white sm:text-4xl lg:text-52">
                6 Core Practices. End-to-End Execution.
              </h2>
            </div>

            <div className="col-span-12 border-t border-black/10 pt-7 dark:border-white/10 lg:col-span-8 lg:flex lg:flex-col lg:justify-end lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="text-base leading-relaxed text-dark/70 dark:text-white/70 sm:text-lg">
                Arvanto is a business advisory and consultancy firm that helps
                organizations turn complexity into durable advantage. We
                combine corporate strategy, artificial intelligence, data &
                decision intelligence, risk, operating transformation, and tax
                advisory to deliver measurable results for boards and C-suite
                teams. Our six integrated practices provide end-to-end
                support—from diagnosis and design through execution and
                sustained performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Practices List */}
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0 py-8 sm:py-12 space-y-16 sm:space-y-24">
        {CAPABILITIES.map((cap, index) => (
          <div
            key={cap.id}
            id={cap.slug}
            className="service-practice grid md:grid-cols-12 gap-8 sm:gap-10 md:gap-14 items-center scroll-mt-32"
          >
            <div className={`service-copy md:col-span-6 space-y-4 sm:space-y-6 ${index % 2 === 0 ? "md:order-2" : "md:order-1"}`}>
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2.5 sm:p-3 rounded-full text-primary shrink-0">
                  <Icon icon={cap.icon} className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <span className="text-[11px] sm:text-xs uppercase tracking-widest text-primary font-bold">
                  {cap.category}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">{cap.title}</h2>
              <p className="text-dark/70 dark:text-white/70 text-sm sm:text-lg leading-relaxed">
                {cap.detailedDescription}
              </p>

              <div className="pt-2 sm:pt-4">
                <h4 className="text-xs sm:text-sm uppercase font-bold text-primary tracking-wider mb-2.5 sm:mb-3">
                  Key Services & Capabilities:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
                  {cap.keyServices.map((service, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2">
                      <Icon icon="ph:check-circle-bold" className="text-primary w-4 h-4 shrink-0" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 sm:pt-6">
                <Link
                  href="/contactus"
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-dark transition duration-300 text-sm sm:text-base"
                >
                  <span>{cap.inquiryLabel ?? `Inquire About ${cap.title}`}</span>
                  <Icon icon="ph:arrow-right-bold" className="service-cta-arrow w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className={`service-image md:col-span-6 h-[240px] sm:h-[320px] md:h-[400px] relative overflow-hidden rounded-lg ${index % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
              <Image
                src={cap.image}
                alt={cap.title}
                fill
                className="service-image-content object-cover transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        ))}

        <section
          aria-labelledby="services-contact-heading"
          className="rounded-3xl bg-dark px-6 py-10 text-white sm:px-10 sm:py-14 md:px-14"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2
                id="services-contact-heading"
                className="text-3xl font-bold sm:text-4xl"
              >
                Ready to discuss your priorities?
              </h2>
              <p className="mt-4 leading-relaxed text-white/75 sm:text-lg">
                Speak with our business advisory team today.
              </p>
            </div>
            <Link
              href="/contactus"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-dark md:self-center"
            >
              Get in Touch
              <Icon
                aria-hidden="true"
                icon="ph:arrow-right-bold"
                className="h-4 w-4"
              />
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="services-faq-heading"
          className="space-y-6"
        >
          <h2
            id="services-faq-heading"
            className="text-3xl font-bold text-dark dark:text-white sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <div className="flex flex-col gap-3 sm:gap-4">
            {SERVICE_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-2xl border border-dark/10 bg-dark/5 dark:border-white/10 dark:bg-white/5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-left font-semibold text-dark marker:hidden dark:text-white sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <Icon
                    aria-hidden="true"
                    icon="ph:caret-down-bold"
                    className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180 sm:h-5 sm:w-5"
                  />
                </summary>
                <p className="border-t border-dark/5 px-4 pb-5 pt-4 text-sm leading-relaxed text-dark/70 dark:border-white/5 dark:text-white/70 sm:px-6 sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
