"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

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
        <Link
          href="/industries"
          className="font-semibold text-primary hover:underline"
        >
          Industries
        </Link>{" "}
        page for current focus areas, or{" "}
        <Link
          href="/contactus"
          className="font-semibold text-primary hover:underline"
        >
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

export function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="services-faq-heading"
      className="mx-auto w-full max-w-5xl space-y-6"
    >
      <h2
        id="services-faq-heading"
        className="text-3xl font-bold text-dark dark:text-white sm:text-4xl"
      >
        Frequently Asked Questions
      </h2>
      <div className="flex flex-col gap-3 sm:gap-4">
        {SERVICE_FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `services-faq-panel-${index}`;

          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-dark/10 bg-dark/5 dark:border-white/10 dark:bg-white/5"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left font-semibold text-dark dark:text-white sm:p-6"
              >
                <span>{faq.question}</span>
                <Icon
                  aria-hidden="true"
                  icon="ph:caret-down-bold"
                  className={`h-4 w-4 shrink-0 transition-transform duration-700 ease-in-out motion-reduce:transition-none sm:h-5 sm:w-5 ${
                    isOpen ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>
              <div
                id={panelId}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-700 ease-in-out motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div
                    className={`border-t border-dark/5 px-4 pb-5 pt-4 text-sm leading-relaxed text-dark/70 transition-opacity duration-500 ease-in-out motion-reduce:transition-none dark:border-white/5 dark:text-white/70 sm:px-6 sm:text-base ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
