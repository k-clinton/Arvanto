"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ArvantoLogoMark } from "@/components/common/ArvantoLogoMark";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Use white content over the transparent header, then switch to theme-aware colors when scrolled.
  const useDarkContent = isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Approach", href: "/approach" },
    { name: "Insights", href: "/insights" },
    { name: "Ventures", href: "/ventures" },
    { name: "Contact", href: "/contactus" },
  ];

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-8 border-b border-white/10 bg-dark/65 text-white backdrop-blur-md sm:h-9">
        <div className="container mx-auto flex h-full max-w-8xl items-center justify-between gap-4 px-4 sm:px-6 2xl:px-0">
          <div className="flex min-w-0 items-center gap-2 text-[10px] sm:text-xs">
            <ArvantoLogoMark
              variant="current"
              size={14}
              className="h-3.5 w-3.5 shrink-0 text-white"
            />
            <span className="shrink-0 font-semibold tracking-wide">Arvanto</span>
            <span aria-hidden="true" className="hidden text-white/40 sm:inline">
              —
            </span>
            <span className="hidden truncate text-white/70 sm:inline">
              For all your business endeavors
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-[10px] text-white/80 sm:gap-6 sm:text-xs">
            <div className="hidden items-center gap-1.5 sm:flex">
              <Icon
                aria-hidden="true"
                icon="ph:globe-bold"
                className="h-3.5 w-3.5"
              />
              <span>Mon - Fri : 8:00 - 16:00</span>
            </div>
            <a
              href="mailto:contact@arvanto.com"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Icon
                aria-hidden="true"
                icon="ph:envelope-simple-bold"
                className="h-3.5 w-3.5"
              />
              <span>contact@arvanto.com</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`
          fixed z-50
          top-10 left-3 right-3
          sm:top-12 sm:left-12 sm:right-12
          md:left-24 md:right-24
          lg:top-[44px] lg:left-48 lg:right-48
          xl:left-[260px] xl:right-[260px]
          rounded-full
          transition-all duration-500 ease-in-out
          outline-none border-none
          ${isScrolled
            ? "bg-white/95 dark:bg-dark/95 backdrop-blur-md shadow-[0_8px_40px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.4)]"
            : "bg-transparent shadow-none"
          }
        `}
      >
        <nav className="flex items-center justify-between h-[62px] sm:h-[76px] lg:h-[82px] px-3.5 sm:px-6 lg:px-8">

          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0" aria-label="Arvanto Home">
            <ArvantoLogoMark
              variant="current"
              size={30}
              className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors duration-500 flex-shrink-0 group-hover:scale-105 transform ${
                useDarkContent ? "text-dark dark:text-white" : "text-white"
              }`}
            />
            <span
              className={`text-base sm:text-lg lg:text-xl font-bold tracking-tight transition-colors duration-500 ${
                useDarkContent ? "text-dark dark:text-white" : "text-white"
              }`}
            >
              Arvanto
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">

            {/* Theme Toggle */}
            <ThemeToggle isScrolled={useDarkContent} />

            {/* Phone — desktop only */}
            <a
              href="tel:+254743057056"
              className={`hidden xl:flex items-center gap-1.5 text-sm font-medium transition-colors duration-500 ${
                useDarkContent
                  ? "text-dark/70 dark:text-white/70 hover:text-primary"
                  : "text-white/90 hover:text-white"
              }`}
            >
              <Icon
                icon="ph:phone-bold"
                className={`w-4 h-4 transition-colors duration-500 ${
                  useDarkContent ? "text-primary" : "text-white"
                }`}
              />
              <span>+254 743 057 056</span>
            </a>

            {/* Divider — desktop only */}
            <div
              className={`hidden xl:block h-5 w-px transition-colors duration-500 ${
                useDarkContent ? "bg-dark/20 dark:bg-white/20" : "bg-white/30"
              }`}
            />

            <button
              onClick={() => setIsMenuOpen(true)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-500 cursor-pointer ${
                useDarkContent
                  ? "bg-dark dark:bg-white border-dark dark:border-white text-white dark:text-dark hover:bg-primary hover:border-primary hover:text-white"
                  : "bg-transparent border-white text-white hover:bg-primary hover:border-primary hover:text-white"
              }`}
              aria-label="Open navigation menu"
            >
              <Icon icon="ph:list-bold" className="w-4 h-4" />
              <span className="hidden sm:block">Menu</span>
            </button>
          </div>
        </nav>
      </header>

      {/* ── Full-screen slide-out Navigation Drawer ───────────────── */}
      <div
        className={`fixed top-0 right-0 h-full w-full bg-dark text-white shadow-2xl transition-transform duration-500 ease-in-out max-w-2xl z-[60] px-8 sm:px-20 overflow-auto no-scrollbar ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-start py-10">
              <button
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation menu"
                className="bg-white p-3 rounded-full cursor-pointer hover:bg-primary hover:text-white transition duration-300 shadow-md"
              >
                <Icon icon="ph:x-bold" className="w-6 h-6 text-black" />
              </button>
            </div>

            <nav aria-label="Main navigation">
              <ul className="w-full flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.name} className="flex items-center group w-fit">
                      <div
                        className={`h-0.5 bg-primary transition-all duration-300 ${
                          isActive ? "w-6 mr-4" : "w-0 group-hover:w-6 group-hover:mr-4"
                        }`}
                      />
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`py-3 text-3xl sm:text-5xl font-medium transition duration-300 ${
                          isActive ? "text-primary font-semibold" : "text-white/40 group-hover:text-primary"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-1 my-16">
            <p className="text-base font-normal text-white/40">Arvanto Advisory &amp; Intelligence</p>
            <a className="text-base font-medium text-white hover:text-primary transition" href="mailto:contact@arvanto.com">
              contact@arvanto.com
            </a>
            <p className="text-base font-normal text-white/70">Nairobi, Kenya • Global Operational Hubs</p>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
