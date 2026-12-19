"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { METHODOLOGY_STEPS } from "@/data/methodology";
import { FAQS } from "@/data/faqs";

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export function MethodologyFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<"methodology" | "faqs">("faqs");

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-8 sm:py-12 bg-page dark:bg-page-dark" id="faqs">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="container max-w-8xl mx-auto px-5 2xl:px-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Sticky image on the left */}
          <div className="lg:sticky lg:top-24 lg:mx-0 mx-auto w-full self-start">
            <div className="relative grid grid-cols-1 items-start overflow-hidden rounded-2xl bg-dark shadow-2xl">
              <Image
                src="/images/arvanto_advisory_methodology.jpg"
                alt="Modern office buildings viewed from below"
                width={600}
                height={711}
                sizes="(max-width: 1024px) 100vw, 50vw"
                aria-hidden={activeTab !== "methodology"}
                className={`col-start-1 row-start-1 block h-auto w-full object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  activeTab === "methodology" ? "opacity-100" : "opacity-0"
                }`}
              />
              <Image
                src="/images/advisory_faq_image.jpg"
                alt="Two professionals discussing a business question"
                width={1300}
                height={1470}
                sizes="(max-width: 1024px) 100vw, 50vw"
                aria-hidden={activeTab !== "faqs"}
                className={`col-start-1 row-start-1 block h-auto w-full transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                  activeTab === "faqs" ? "opacity-100" : "opacity-0"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent p-5 sm:p-10 flex flex-col justify-end">
                <div
                  key={activeTab}
                  className="methodology-faq-copy flex flex-col items-start"
                >
                  <span className="text-[11px] sm:text-xs uppercase tracking-widest text-primary font-bold bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 w-fit">
                    {activeTab === "faqs"
                      ? "Frequently Asked Questions"
                      : "Arvanto Methodology"}
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-3 sm:mt-4 leading-tight">
                    {activeTab === "faqs"
                      ? "Clear answers. Confident decisions."
                      : "Discover → Diagnose → Quantify → Transform → Scale"}
                  </h3>
                  <p className="text-white/80 text-xs sm:text-sm mt-1.5 sm:mt-2 line-clamp-3 sm:line-clamp-none">
                    {activeTab === "faqs"
                      ? "Straightforward answers about how we work, what to expect, and how Arvanto can help your organization."
                      : "A disciplined 5 stage framework engineered to turn complex systemic challenges into measurable financial results."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Keep headings fixed while the methodology or FAQ data scrolls */}
          <div className="lg:px-6">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                onClick={() => { setActiveTab("methodology"); setOpenIndex(0); }}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm transition cursor-pointer ${
                  activeTab === "methodology"
                    ? "bg-primary text-white"
                    : "bg-dark/5 dark:bg-white/10 text-dark/75 dark:text-white/75 hover:bg-dark/10"
                }`}
              >
                01 - 05 Methodology
              </button>
              <button
                onClick={() => { setActiveTab("faqs"); setOpenIndex(0); }}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm transition cursor-pointer ${
                  activeTab === "faqs"
                    ? "bg-primary text-white"
                    : "bg-dark/5 dark:bg-white/10 text-dark/75 dark:text-white/75 hover:bg-dark/10"
                }`}
              >
                Frequent Questions
              </button>
            </div>

            <div key={activeTab} className="methodology-faq-copy">
              <p className="text-dark/75 dark:text-white/75 text-sm sm:text-base font-semibold flex items-center gap-2">
                <Icon icon="ph:question-bold" className="text-xl sm:text-2xl text-primary" />
                {activeTab === "methodology" ? "Our Approach" : "Frequently Asked Questions"}
              </p>
              <h2 className="text-xl sm:text-2xl lg:text-3xl leading-[1.2] font-medium text-dark dark:text-white mt-2 mb-3 sm:mb-4">
                {activeTab === "methodology"
                  ? "How Arvanto delivers transformational value"
                  : "Everything about Arvanto advisory"}
              </h2>
              <p className="text-sm sm:text-base text-dark/50 dark:text-white/50 mb-6 sm:mb-8 leading-relaxed">
                {activeTab === "methodology"
                  ? "We follow a clear and rigorous process that prioritises transparency, quantified impact, and sustainable execution at every stage."
                  : "Answers about our strategy, AI, risk, transformation and business advisory services in Kenya and East Africa."}
              </p>

              {/* Accordion List */}
              <div
                className={`flex flex-col gap-3 sm:gap-4 ${
                  activeTab === "methodology"
                    ? "lg:max-h-[644px] lg:overflow-y-auto lg:pr-2"
                    : ""
                }`}
              >
                {activeTab === "methodology"
                  ? METHODOLOGY_STEPS.map((step, idx) => {
                      const isOpen = openIndex === idx;
                      const panelId = `methodology-panel-${step.step}`;

                      return (
                        <div
                          key={step.step}
                          className="rounded-2xl border border-dark/10 dark:border-white/10 overflow-hidden bg-dark/5 dark:bg-white/5 transition"
                        >
                          <button
                            onClick={() => toggleAccordion(idx)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 font-semibold text-dark dark:text-white text-base sm:text-xl cursor-pointer"
                          >
                            <span className="flex items-center gap-3 sm:gap-4">
                              <span className="text-primary font-bold text-xl sm:text-2xl">{step.step}</span>
                              <span>{step.title}</span>
                              <span className="text-xs text-dark/50 dark:text-white/50 font-normal hidden sm:inline-block">
                                — {step.subtitle}
                              </span>
                            </span>
                            <Icon
                              icon="ph:caret-down-bold"
                              className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-700 ease-in-out shrink-0 motion-reduce:transition-none ${
                                isOpen ? "rotate-180 text-primary" : ""
                              }`}
                            />
                          </button>
                          <div
                            id={panelId}
                            aria-hidden={!isOpen}
                            className={`grid transition-[grid-template-rows] duration-700 ease-in-out motion-reduce:transition-none ${
                              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                          >
                            <div className="min-h-0 overflow-hidden">
                              <div
                                className={`px-4 sm:px-6 pb-5 sm:pb-6 pt-0 text-dark/70 dark:text-white/70 text-sm sm:text-base border-t border-dark/5 dark:border-white/5 mt-1 transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                                  isOpen ? "opacity-100" : "opacity-0"
                                }`}
                              >
                                <p className="mt-3 leading-relaxed">{step.description}</p>
                                <div className="mt-4">
                                  <p className="text-xs uppercase font-bold text-primary tracking-wider mb-2">
                                    Key Deliverables:
                                  </p>
                                  <ul className="list-disc list-inside text-xs sm:text-sm space-y-1 text-dark/80 dark:text-white/80">
                                    {step.keyOutputs.map((output, oIdx) => (
                                      <li key={oIdx}>{output}</li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  : FAQS.map((faq, idx) => {
                      const isOpen = openIndex === idx;
                      const panelId = `faq-panel-${faq.id}`;

                      return (
                        <article
                          key={faq.id}
                          className="rounded-2xl border border-dark/10 dark:border-white/10 overflow-hidden bg-dark/5 dark:bg-white/5 transition"
                        >
                          <button
                            onClick={() => toggleAccordion(idx)}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 font-semibold text-dark dark:text-white text-base sm:text-lg cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            <Icon
                              icon="ph:caret-down-bold"
                              className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-700 ease-in-out shrink-0 motion-reduce:transition-none ${
                                isOpen ? "rotate-180 text-primary" : ""
                              }`}
                            />
                          </button>
                          <div
                            id={panelId}
                            aria-hidden={!isOpen}
                            className={`grid transition-[grid-template-rows] duration-700 ease-in-out motion-reduce:transition-none ${
                              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                          >
                            <div className="min-h-0 overflow-hidden">
                              <div
                                className={`px-4 sm:px-6 pb-5 sm:pb-6 pt-0 text-dark/70 dark:text-white/70 text-sm sm:text-base border-t border-dark/5 dark:border-white/5 mt-1 transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                                  isOpen ? "opacity-100" : "opacity-0"
                                }`}
                              >
                                <p className="mt-3 leading-relaxed">
                                  {faq.answer}
                                </p>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
