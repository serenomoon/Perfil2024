"use client";

import { useEffect, useRef, useState } from "react";

const FULL_TITLE = "Cosas que me apasionan";
const TYPE_START_DELAY_MS = 400;
const TYPE_CHAR_INTERVAL_MS = 88;
const CURSOR_LINGER_MS = 1800;

export function HobbiesHeading() {
  const containerRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setHasEntered(true);
      setTypedLength(FULL_TITLE.length);
      setShowCursor(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered || typedLength >= FULL_TITLE.length) return;

    const delay =
      typedLength === 0 ? TYPE_START_DELAY_MS : TYPE_CHAR_INTERVAL_MS;

    const timerId = window.setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 1, FULL_TITLE.length));
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [hasEntered, typedLength]);

  useEffect(() => {
    if (!hasEntered || typedLength < FULL_TITLE.length || !showCursor) return;

    const lingerId = window.setTimeout(() => {
      setShowCursor(false);
    }, CURSOR_LINGER_MS);

    return () => window.clearTimeout(lingerId);
  }, [hasEntered, typedLength, showCursor]);

  return (
    <div
      ref={containerRef}
      className="mb-8 flex flex-col items-center text-center"
    >
      <span
        className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] text-salmon ${hasEntered ? "animate-wipe-ltr" : "opacity-0"
          }`}
      >
        Un poco más sobre mí
      </span>

      <h2
        className="mt-1.5 min-h-[2.25rem] sm:min-h-[2.5rem] font-ink text-2xl sm:text-3xl tracking-wide text-forest"
        aria-label={FULL_TITLE}
      >
        <span className="relative inline-block" aria-hidden="true">
          {FULL_TITLE.slice(0, typedLength)}
          {hasEntered && showCursor && (
            <span
              aria-hidden="true"
              className="animate-ink-cursor pointer-events-none absolute -right-1.5 top-1/2 h-[1em] w-[2px] -translate-y-1/2 bg-salmon"
            />
          )}
        </span>
      </h2>

      <div
        aria-hidden="true"
        className={`mt-2.5 flex items-center justify-center gap-2 transition-opacity duration-500 ${hasEntered ? "opacity-100" : "opacity-0"
          }`}
      >
        <span className="h-px w-12 bg-forest/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-salmon" />
        <span className="h-px w-12 bg-forest/25" />
      </div>
    </div>
  );
}
