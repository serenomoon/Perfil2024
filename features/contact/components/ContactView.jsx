"use client";

import { useEffect, useRef, useState } from "react";
import { SOCIAL_LINKS } from "../data/socialLinks";

const REVEAL_THRESHOLD = 0.85;
const MAX_SIDE_SHIFT_PERCENT = 42;
const MAX_FOREGROUND_BLUR_PX = 4.2;

export function ContactView() {
  const runwayRef = useRef(null);
  const bgRef = useRef(null);
  const rightRef = useRef(null);
  const leftRef = useRef(null);
  const cueRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const applyProgress = (rawProgress) => {
      const p = Math.max(0, Math.min(1, rawProgress));
      // Smooth ease-out feel at the very end so layers settle gently
      const eased = 1 - Math.pow(1 - p, 2);

      const bgScale = 1 + eased * 0.08;
      const rightScale = 1 + eased * 0.1;
      const leftScale = 1 + eased * 0.12;
      const shift = eased * MAX_SIDE_SHIFT_PERCENT;
      const fgBlur = eased * MAX_FOREGROUND_BLUR_PX;

      if (bgRef.current) {
        bgRef.current.style.transform = `scale(${bgScale.toFixed(4)})`;
      }
      if (rightRef.current) {
        rightRef.current.style.transform = `translate3d(${shift.toFixed(
          2
        )}%, 0, 0) scale(${rightScale.toFixed(4)})`;
        rightRef.current.style.filter =
          fgBlur > 0.05 ? `blur(${fgBlur.toFixed(2)}px)` : "none";
      }
      if (leftRef.current) {
        leftRef.current.style.transform = `translate3d(-${shift.toFixed(
          2
        )}%, 0, 0) scale(${leftScale.toFixed(4)})`;
        leftRef.current.style.filter =
          fgBlur > 0.05 ? `blur(${fgBlur.toFixed(2)}px)` : "none";
      }
      if (cueRef.current) {
        const cueOpacity = Math.max(0, 1 - p * 5);
        cueRef.current.style.opacity = cueOpacity.toFixed(3);
      }

      setIsRevealed((prev) => {
        const next = p >= REVEAL_THRESHOLD;
        return prev === next ? prev : next;
      });
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      applyProgress(1);
      return;
    }

    // Start at top of cave entrance on mount
    window.scrollTo({ top: 0, behavior: "instant" });

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const runway = runwayRef.current;
      if (!runway) return;

      const rect = runway.getBoundingClientRect();
      const totalScrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
      const progress = -rect.top / totalScrollable;
      applyProgress(progress);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div ref={runwayRef} className="relative h-[165dvh] w-full bg-[#111513]">
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        {/* Layer 1 (Back): Cave interior background */}
        <img
          ref={bgRef}
          src="/img/contact_background.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-[1] h-full w-full object-cover will-change-transform"
        />

        {/* Layer 2 (Mid-foreground): Right cave wall sliding right */}
        <img
          ref={rightRef}
          src="/img/contact_background_right.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full object-cover will-change-transform"
        />

        {/* Layer 3 (Top-most foreground): Left cave wall sliding left */}
        <img
          ref={leftRef}
          src="/img/contact_background_left.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] h-full w-full object-cover will-change-transform"
        />

        {/* Gentle vignette so the revealed card pops cleanly */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[10] bg-forest-dark/45 transition-opacity duration-700 ${isRevealed ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Initial scroll prompt that fades away as soon as you start scrolling */}
        <div
          ref={cueRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-10 z-[15] flex justify-center"
        >
          <span className="animate-ghibli-float rounded-full border border-mostaza/45 bg-forest-dark/75 px-5 py-2 font-merriweather text-sm text-mostaza shadow-ghibli backdrop-blur-md">
            Scrolleá para entrar ↓
          </span>
        </div>

        {/* Contact presentation card revealed in staggered sequence when reaching max scroll depth */}
        <div
          className={`relative z-[20] flex h-full w-full flex-col items-center justify-center px-4 pt-16 pb-8 ${isRevealed ? "pointer-events-auto" : "pointer-events-none"
            }`}
        >
          {/* 1. Title appears first */}
          <h1
            className={`mb-4 font-sacramento text-6xl sm:text-7xl text-mostaza poster-title-outline transition-all duration-500 ease-out ${isRevealed
              ? "opacity-100 translate-y-0 animate-ghibli-float"
              : "opacity-0 -translate-y-4"
              }`}
          >
            Contacto!
          </h1>

          {/* 2. Card appears second */}
          <div
            className={`w-full max-w-md rounded-3xl border border-mostaza/30 bg-parchment/95 p-6 sm:p-8 text-center shadow-ghibli-lg backdrop-blur-md transition-all duration-500 ease-out ${isRevealed
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-6 scale-95"
              }`}
            style={{
              transitionDelay: isRevealed ? "260ms" : "0ms",
            }}
          >
            <div className="mx-auto h-48 w-48 sm:h-56 sm:w-56 overflow-hidden rounded-2xl bg-cream ring-2 ring-salmon/20 shadow-ghibli">
              <img
                src="/img/contactback.jpg"
                alt="Contacto"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-5 font-merriweather text-sm sm:text-base text-ink-muted">
              Escribime o encontrame por acá
            </p>

            {/* 3. Social buttons pop in one by one from left to right */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {SOCIAL_LINKS.map(
                ({ id, href, title, ariaLabel, external, Icon }, index) => (
                  <span
                    key={id}
                    style={{
                      transitionDelay: isRevealed
                        ? `${540 + index * 130}ms`
                        : "0ms",
                    }}
                    className={`inline-block transition-all duration-300 ease-out ${
                      isRevealed
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-4 scale-75"
                    }`}
                  >
                    <a
                      href={href}
                      title={title ?? ariaLabel}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-mostaza shadow-ghibli transition-all duration-200 hover:-translate-y-1 hover:bg-salmon hover:text-white"
                      aria-label={ariaLabel}
                    >
                      <Icon size={28} />
                    </a>
                  </span>
                )
              )}
            </div>

            <span
              style={{
                transitionDelay: isRevealed ? "1050ms" : "0ms",
              }}
              className={`mt-5 inline-block transition-all duration-500 ${
                isRevealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2"
              }`}
            >
              <a
                href="mailto:saulofernandezibar@gmail.com"
                className="text-xs sm:text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-salmon"
              >
                saulofernandezibar@gmail.com
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
