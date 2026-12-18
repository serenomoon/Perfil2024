"use client";

import { useEffect, useRef, useState } from "react";

const SECOND_BUBBLE_DELAY_MS = 1000;
const THIRD_BUBBLE_DELAY_MS = 2400;

function DialogueBubble({
  children,
  tailSide,
  visible,
  accent = false,
  className = "",
}) {
  const tailClasses =
    tailSide === "right"
      ? "hidden sm:block -right-2 top-1/2 -translate-y-1/2 border-t border-r rotate-45"
      : "hidden sm:block -left-2 top-1/2 -translate-y-1/2 border-b border-l rotate-45";

  const borderColor = accent ? "border-salmon/45" : "border-forest/20";

  return (
    <div
      className={`relative rounded-2xl border bg-white px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-ghibli ${borderColor} ${
        visible ? "animate-ghibli-pop-bounce" : "opacity-0 pointer-events-none"
      } ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute h-3.5 w-3.5 bg-white ${borderColor} ${tailClasses}`}
      />
    </div>
  );
}

export function BaronDialogueFooter() {
  const sectionRef = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setStep(3);
      return;
    }

    let timers = [];
    let completed = false;

    const clearTimers = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (completed) return;

        if (entry.isIntersecting) {
          clearTimers();
          setStep(1);
          timers = [
            window.setTimeout(() => setStep(2), SECOND_BUBBLE_DELAY_MS),
            window.setTimeout(() => {
              setStep(3);
              completed = true;
              observer.disconnect();
            }, THIRD_BUBBLE_DELAY_MS),
          ];
        } else {
          // If async works loading pushes the footer out of view mid-sequence, reset so it plays cleanly when scrolled back into view
          clearTimers();
          setStep(0);
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-gradient-to-b from-cream to-parchment"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-5 sm:gap-6">
          {/* Left column: Haru's two bubbles */}
          <div className="flex flex-col items-center sm:items-end gap-3">
            <DialogueBubble
              tailSide="right"
              visible={step >= 1}
              className="max-w-xs text-center sm:text-right text-ink-muted"
            >
              ¿Realmente hiciste todo esto por vos mismo?
            </DialogueBubble>

            <DialogueBubble
              tailSide="right"
              visible={step >= 3}
              accent
              className="max-w-[220px] text-center sm:text-right font-merriweather font-semibold text-salmon"
            >
              ¿Qué es StackOverflow?
            </DialogueBubble>
          </div>

          {/* Center illustration: Haru & Baron */}
          <img
            src="/img/ofcorse.png"
            alt="Haru y el Barón conversando"
            className="mx-auto h-36 w-36 sm:h-44 sm:w-44 object-contain drop-shadow-md shrink-0"
          />

          {/* Right column: Baron's reply */}
          <div className="flex flex-col items-center sm:items-start">
            <DialogueBubble
              tailSide="left"
              visible={step >= 2}
              className="max-w-xs text-center sm:text-left text-ink-muted"
            >
              Por supuesto, no soy sólo un gato que se lame la entrepierna...
              ¿StackOverflow cuenta como ayuda?
            </DialogueBubble>
          </div>
        </div>
      </div>
    </section>
  );
}
