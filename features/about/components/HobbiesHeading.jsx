"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

const TYPE_START_DELAY_MS = 400;
const TYPE_CHAR_INTERVAL_MS = 88;
const CURSOR_LINGER_MS = 1800;

export function HobbiesHeading() {
  const { t } = useLanguage();
  const fullTitle = t.about.hobbies.title;
  const containerRef = useRef(null);
  const hasFinishedInitialTypeRef = useRef(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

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
    if (hasFinishedInitialTypeRef.current) {
      setTypedLength(fullTitle.length);
    }
  }, [fullTitle]);

  useEffect(() => {
    if (!hasEntered || typedLength >= fullTitle.length) {
      if (hasEntered && typedLength >= fullTitle.length) {
        hasFinishedInitialTypeRef.current = true;
      }
      return;
    }

    const delay =
      typedLength === 0 ? TYPE_START_DELAY_MS : TYPE_CHAR_INTERVAL_MS;

    const timerId = window.setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 1, fullTitle.length));
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [hasEntered, typedLength, fullTitle.length]);

  useEffect(() => {
    if (!hasEntered || typedLength < fullTitle.length || !showCursor) return;

    const lingerId = window.setTimeout(() => {
      setShowCursor(false);
    }, CURSOR_LINGER_MS);

    return () => window.clearTimeout(lingerId);
  }, [hasEntered, typedLength, showCursor, fullTitle.length]);

  return (
    <div
      ref={containerRef}
      className="mb-8 flex flex-col items-center text-center"
    >
      <span
        className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] text-salmon ${hasEntered ? "animate-wipe-ltr" : "opacity-0"
          }`}
      >
        {t.about.hobbies.eyebrow}
      </span>

      <h2
        className="mt-1.5 min-h-[2.25rem] sm:min-h-[2.5rem] font-ink text-2xl sm:text-3xl tracking-wide text-forest"
        aria-label={fullTitle}
      >
        <span className="relative inline-block" aria-hidden="true">
          {fullTitle.slice(0, typedLength)}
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
