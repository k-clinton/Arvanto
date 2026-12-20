"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { INDUSTRIES } from "@/data/industries";

const FOOTER_INDUSTRIES = [...INDUSTRIES];
const financialServicesIndex = FOOTER_INDUSTRIES.findIndex(
  (industry) => industry.slug === "financial-services",
);
const publicSectorIndex = FOOTER_INDUSTRIES.findIndex(
  (industry) => industry.slug === "public-sector",
);

if (financialServicesIndex === -1 || publicSectorIndex === -1) {
  throw new Error("Footer industry listings are missing a required sector.");
}

[FOOTER_INDUSTRIES[financialServicesIndex], FOOTER_INDUSTRIES[publicSectorIndex]] = [
  FOOTER_INDUSTRIES[publicSectorIndex],
  FOOTER_INDUSTRIES[financialServicesIndex],
];

export function Footer() {
  return (
    <footer className="relative z-10 bg-dark" data-scroll-to-top-contrast="">
      <div className="container mx-auto max-w-8xl pt-8 sm:pt-12 px-4 sm:px-6 lg:px-0">
        {/* Newsletter / Subscription Bar */}
        <div className="flex lg:items-center justify-between items-start lg:items-end lg:gap-11 pb-8 sm:pb-12 border-b border-white/10 lg:flex-nowrap flex-wrap gap-6">
          <p className="text-white text-sm lg:max-w-1/5">
            Stay updated with Arvanto&apos;s latest transformation insights, research briefings, and executive reports.
          </p>

          <div className="flex lg:flex-row flex-col items-start lg:items-center lg:gap-10 gap-3 w-full lg:w-auto">
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-2.5 lg:order-1 order-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter Your Corporate Email"
                className="rounded-full py-3.5 sm:py-4 px-5 sm:px-6 bg-white/10 placeholder:text-white/60 text-white focus-visible:outline-0 border border-white/10 text-sm w-full sm:w-72"
              />
              <button
                type="submit"
                className="text-dark bg-white py-3.5 sm:py-4 px-7 sm:px-8 font-semibold rounded-full hover:bg-primary hover:text-white duration-300 hover:cursor-pointer whitespace-nowrap text-sm sm:text-base w-full sm:w-auto text-center"
              >
                Subscribe
              </button>
            </form>
            <p className="text-white/40 text-xs sm:text-sm lg:max-w-[45%] order-1 lg:order-2">
              By subscribing, you agree to receive Arvanto executive briefings. You can unsubscribe at any time.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-white/60 hover:text-primary transition" aria-label="LinkedIn">
              <Icon icon="ph:linkedin-logo-bold" className="w-6 h-6" />
            </a>
            <a href="#" className="text-white/60 hover:text-primary transition" aria-label="Twitter">
              <Icon icon="ph:twitter-logo-bold" className="w-6 h-6" />
            </a>
            <a href="https://wa.me/+254743057056" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition" aria-label="WhatsApp">
              <Icon icon="ph:whatsapp-logo-bold" className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Main Footer Body */}
        <div className="py-8 sm:py-12 border-b border-white/10">
          <div className="grid grid-cols-12 sm:gap-10 gap-y-8">
            <div className="col-span-12 xl:col-span-5">
              <h2 className="text-white leading-[1.2] text-2xl sm:text-3xl lg:text-40 font-medium mb-6">
                Begin your path to success <br /> contact us today.
              </h2>
              <Link
                className="inline-block bg-primary text-sm sm:text-base font-semibold py-3.5 sm:py-4 px-7 sm:px-8 rounded-full text-white hover:bg-white hover:text-dark duration-300 hover:cursor-pointer"
                href="/contactus"
              >
                Get In Touch
              </Link>
            </div>

            <div className="md:col-span-3 sm:col-span-6 col-span-12 xl:col-span-2">
              <div className="flex flex-col gap-3 sm:gap-4 w-fit">
                <p className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wider mb-1">Navigation</p>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/about">
                    About Arvanto
                  </Link>
                </div>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/approach">
                    Methodology
                  </Link>
                </div>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/insights">
                    Insights & Research
                  </Link>
                </div>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/ventures">
                    Arvanto Ventures
                  </Link>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 sm:col-span-6 col-span-12 xl:col-span-2 sm:-translate-x-5">
              <div className="flex flex-col gap-3 sm:gap-4 w-fit">
                <p className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wider mb-1">Capabilities</p>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/services#strategy-growth">
                    Strategy & Growth
                  </Link>
                </div>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/services#ai-technology">
                    AI & Technology
                  </Link>
                </div>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/services#data-decision-intelligence">
                    Data & Intelligence
                  </Link>
                </div>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/services#risk-performance">
                    Risk & Performance
                  </Link>
                </div>
                <div>
                  <Link className="text-white/40 text-xs sm:text-sm hover:text-white transition" href="/services#transformation-operations">
                    Transformation & Ops
                  </Link>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 sm:col-span-6 col-span-12 xl:col-span-3">
              <div className="flex flex-col gap-3 sm:gap-4">
                <p className="sm:-translate-x-5 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider mb-1">Industries</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-y-4">
                  <Link
                    className="sm:odd:-translate-x-5 whitespace-nowrap text-white/40 text-xs sm:text-sm hover:text-white transition"
                    href="/industries"
                  >
                    All Industries
                  </Link>
                  {FOOTER_INDUSTRIES.map((industry) => (
                    <Link
                      key={industry.slug}
                      className="sm:odd:-translate-x-5 whitespace-nowrap text-white/40 text-xs sm:text-sm hover:text-white transition"
                      href={`/industries/${industry.slug}`}
                    >
                      {industry.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-8 sm:py-12 gap-4 text-center sm:text-left">
          <p className="text-white/40 text-xs sm:text-sm">
            © 2026 Arvanto. Global Business Transformation & Value Creation Consultancy. All rights reserved.
          </p>
          <div className="flex gap-6 sm:gap-8 items-center">
            <Link className="text-white/40 hover:text-primary text-xs sm:text-sm transition" href="/terms-and-conditions">
              Terms & Conditions
            </Link>
            <Link className="text-white/40 hover:text-primary text-xs sm:text-sm transition" href="/privacy-policy">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
