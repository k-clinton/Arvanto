"use client";

import { Icon } from "@iconify/react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

const PAGE_HERO_SLIDE_DURATION_MS = 5300;

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  images: string[];
  backLink?: {
    href: string;
    label: string;
  };
  imageAlt?: string;
  titleClassName?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  images,
  backLink,
  imageAlt = "",
  titleClassName = "max-w-5xl text-3xl sm:text-5xl md:text-7xl",
  children,
}: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const imageSceneRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState(() => new Set([0]));
  const activeIndexRef = useRef(0);
  const imagesRef = useRef(images);
  imagesRef.current = images;

  useEffect(() => {
    const hero = heroRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!hero || !imageSceneRef.current || prefersReducedMotion) {
      return;
    }

    const initialTop = hero.getBoundingClientRect().top;
    let frame: number | undefined;

    const updatePosition = () => {
      frame = undefined;
      const scrolledDistance = initialTop - hero.getBoundingClientRect().top;
      if (imageSceneRef.current) {
        imageSceneRef.current.style.transform = `translate3d(0, ${scrolledDistance}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (frame === undefined) {
        frame = window.requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  useEffect(() => {
    if (
      imagesRef.current.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      const currentIndex = activeIndexRef.current;
      const imageCount = imagesRef.current.length;
      const nextIndex = Math.floor(Math.random() * (imageCount - 1));
      const nextIndexWithoutCurrent =
        nextIndex >= currentIndex ? nextIndex + 1 : nextIndex;

      activeIndexRef.current = nextIndexWithoutCurrent;
      setActiveIndex(nextIndexWithoutCurrent);
      setVisitedIndices((visited) => new Set(visited).add(nextIndexWithoutCurrent));
    }, PAGE_HERO_SLIDE_DURATION_MS);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative -mt-[102px] min-h-[340px] pt-[102px] sm:-mt-[124px] sm:min-h-[420px] sm:pt-[124px] lg:-mt-[126px] lg:pt-[126px] flex items-end overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden bg-dark">
        <div
          ref={imageSceneRef}
          className="absolute inset-0 will-change-transform"
        >
          <div
            role={imageAlt ? "img" : undefined}
            aria-label={imageAlt || undefined}
            aria-hidden={imageAlt ? undefined : true}
            className="absolute inset-0"
          >
            {images.map((image, index) => {
              const direction = index % 2 === 0 ? "left" : "right";
              const isActive = index === activeIndex;
              const hasBeenActive = visitedIndices.has(index);

              return (
                <div
                  key={`${image}-${index}`}
                  className={`page-hero-image-layer absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                    hasBeenActive
                      ? `hero-image-pan-${direction}`
                      : `hero-image-pan-start-${direction}`
                  } ${
                    isActive
                      ? `opacity-100 hero-image-ken-burns-${direction}`
                      : "opacity-0"
                  }`}
                  style={{
                    backgroundImage: `url("${image}")`,
                    backgroundPosition: "center center",
                    ...(isActive
                      ? {
                          animationDuration: `${PAGE_HERO_SLIDE_DURATION_MS}ms`,
                        }
                      : {}),
                  }}
                />
              );
            })}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20"
          />
        </div>
      </div>
      <div className="container relative z-10 max-w-8xl mx-auto px-5 2xl:px-0 py-8 sm:py-12 text-white">
        {backLink && (
          <Link
            href={backLink.href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors mb-8"
          >
            <Icon icon="ph:arrow-left-bold" aria-hidden="true" />
            {backLink.label}
          </Link>
        )}
        <p className="text-xs sm:text-sm uppercase tracking-widest text-primary font-bold mb-3">
          {eyebrow}
        </p>
        <h1 className={`${titleClassName} font-bold leading-tight`}>{title}</h1>
        <p className="max-w-3xl text-sm sm:text-lg md:text-xl text-white/90 leading-relaxed mt-4 sm:mt-6">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
