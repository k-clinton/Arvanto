"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function VideoBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setShouldLoadVideo(false);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo || !videoRef.current) return;

    const video = videoRef.current;
    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay may be blocked until user interaction; the gradient background remains visible.
    });
  }, [shouldLoadVideo]);

  return (
    <section ref={sectionRef} className="py-12 bg-page dark:bg-page-dark">
      <div className="w-full">
        <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-dark via-[#123a52] to-skyblue sm:min-h-[500px] lg:min-h-[65vh]">
          <video
            ref={videoRef}
            className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-500 ${
              hasStarted ? "opacity-100" : "opacity-0"
            }`}
            autoPlay={shouldLoadVideo}
            loop
            muted
            playsInline
            preload={shouldLoadVideo ? "auto" : "metadata"}
            onPlaying={() => setHasStarted(true)}
            aria-label="Background video showing digital transformation"
          >
            <source src="/videos/business_meeting.mp4" type="video/mp4" />
          </video>
          <div className="relative z-10 w-full px-4 py-16 sm:py-20 lg:py-24">
            <div className="flex flex-col items-center gap-6 sm:gap-8">
              <h2 className="text-white lg:text-52 md:text-40 text-2xl sm:text-3xl max-w-full sm:max-w-3/4 text-center font-medium leading-tight drop-shadow-md">
                Enter a realm where bold strategy and artificial intelligence unite.
              </h2>
              <Link
                className="bg-white py-3.5 sm:py-4 px-7 sm:px-8 rounded-full text-dark hover:bg-primary hover:text-white duration-300 font-semibold transition text-sm sm:text-base text-center"
                href="/contactus"
              >
                Discuss Your Challenge
              </Link>
            </div>
          </div>
        </div>

        {/* Marquee Banner */}
        <div className="w-full py-5 bg-primary overflow-hidden">
          <div className="flex items-center gap-40 animate-slide">
            <p className="text-white font-semibold uppercase text-sm tracking-widest whitespace-nowrap relative after:absolute after:w-20 after:h-px after:bg-white after:top-2.5 after:-right-32">
              STRATEGY & GROWTH — TURNING COMPLEXITY INTO OPPORTUNITY!
            </p>
            <p className="text-white font-semibold uppercase text-sm tracking-widest whitespace-nowrap relative after:absolute after:w-20 after:h-px after:bg-white after:top-2.5 after:-right-32">
              COMBINING DATA, AI & QUANTITATIVE INTELLIGENCE FOR SCALABLE VALUE!
            </p>
            <p className="text-white font-semibold uppercase text-sm tracking-widest whitespace-nowrap relative after:absolute after:w-20 after:h-px after:bg-white after:top-2.5 after:-right-32">
              GLOBAL BUSINESS TRANSFORMATION CONSULTANCY FOUNDED IN AFRICA!
            </p>
            <p className="text-white font-semibold uppercase text-sm tracking-widest whitespace-nowrap relative after:absolute after:w-20 after:h-px after:bg-white after:top-2.5 after:-right-32">
              STRATEGY & GROWTH — TURNING COMPLEXITY INTO OPPORTUNITY!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
