"use client";

import { useRef, useState } from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

const MISSED_ATTEMPTS_TO_REVEAL = 3;

export function KikiCvBanner() {
  const { t } = useLanguage();
  const cv = t.about.cv;
  const [missedAttempts, setMissedAttempts] = useState(0);
  const caughtViaPointerRef = useRef(false);
  const showDirectCvButton = missedAttempts >= MISSED_ATTEMPTS_TO_REVEAL;

  const handleSkyPointerDown = () => {
    if (!showDirectCvButton) {
      setMissedAttempts((count) => count + 1);
    }
  };

  const handleKikiPointerDown = (event) => {
    event.stopPropagation();
    caughtViaPointerRef.current = true;
    window.open(cv.url, "_blank", "noopener,noreferrer");
  };

  const handleKikiClick = (event) => {
    event.stopPropagation();
    if (caughtViaPointerRef.current) {
      // Already opened on pointerdown (prevents double-tab when Kiki is caught cleanly)
      event.preventDefault();
      caughtViaPointerRef.current = false;
    }
  };

  return (
    <section className="relative w-full overflow-hidden">
      <div
        onPointerDown={handleSkyPointerDown}
        className="relative flex h-72 sm:h-80 w-full flex-col items-center justify-between overflow-hidden bg-cover bg-center pt-16 pb-5 select-none"
        style={{ backgroundImage: "url('/img/sky.jpg')" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 sm:h-36"
          style={{
            background:
              "linear-gradient(to bottom, #FAF6EE 0%, rgba(250, 246, 238, 0.85) 35%, rgba(250, 246, 238, 0.35) 70%, rgba(250, 246, 238, 0) 100%)",
          }}
        />

        <p className="animate-cloud-breathe relative z-10 px-4 text-center font-ink text-2xl sm:text-3xl font-medium tracking-wider text-ink drop-shadow-[0_1px_10px_rgba(250,246,238,0.95)]">
          {cv.callout}
        </p>

        <div className="animate-kiki-flight relative z-10">
          <a
            className="flex h-28 items-center justify-center px-3 transition-transform duration-200 hover:scale-110 cursor-pointer"
            href={cv.url}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            onPointerDown={handleKikiPointerDown}
            onClick={handleKikiClick}
            aria-label={cv.ariaLabel}
          >
            <img
              src="/img/kiki.webp"
              alt={cv.kikiAlt}
              draggable={false}
              className="h-[100px] w-[150px] object-contain drop-shadow-[0_6px_12px_rgba(31,54,45,0.35)]"
            />
          </a>
        </div>

        <div className="relative z-10 flex min-h-[42px] items-center justify-center">
          {showDirectCvButton && (
            <a
              href={cv.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
              className="animate-ghibli-pop-bounce inline-flex items-center justify-center rounded-full border-2 border-ink/85 bg-salmon px-5 py-2 font-sans text-xs sm:text-sm font-bold tracking-wide text-white shadow-[0_3px_0_rgba(38,45,42,0.35)] transition-colors duration-200 hover:bg-rojito"
            >
              {cv.directButton}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
