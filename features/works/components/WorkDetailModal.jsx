"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import {
  extractWorkTechnologies,
  getLocalizedWorkMessage,
  getLocalizedWorkTitle,
} from "../lib/workHelpers";

export function WorkDetailModal({ work, frameNumber, onClose }) {
  const { lang, t } = useLanguage();
  const modalCopy = t.works.modal;
  const scrollContainerRef = useRef(null);
  const parallaxImgRef = useRef(null);

  useEffect(() => {
    if (!work) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [work, onClose]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    const img = parallaxImgRef.current;
    if (!container || !img) return;

    const scrollTop = container.scrollTop;
    const translateY = scrollTop * 0.35;
    const scale = 1 + Math.min(scrollTop / 1400, 0.07);
    img.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
  };

  if (!work || typeof document === "undefined") return null;

  const technologies = extractWorkTechnologies(work);
  const title = getLocalizedWorkTitle(work, lang);
  const message = getLocalizedWorkMessage(work, lang);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[55] flex items-center justify-center bg-forest-dark/75 backdrop-blur-md p-3 sm:p-6"
    >
      {/* Vertical 35mm filmstrip frame modal */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="animate-modal-expand relative flex max-h-[84dvh] w-[94vw] sm:w-[82vw] lg:w-[70vw] max-w-5xl items-stretch overflow-hidden rounded-xl border border-black/60 bg-[#191714] shadow-ghibli-lg"
      >
        {/* Left vertical 35mm sprocket column */}
        <div
          aria-hidden="true"
          className="film-sprockets-vertical hidden sm:block shrink-0 border-r border-white/10"
        />

        {/* Center film frame window */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-parchment">
          {/* Thin top filmstrip edge bar */}
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#191714] px-4 sm:px-5 py-2.5 text-mostaza select-none">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-mostaza/80">
              35MM · FRAME {frameNumber}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-mostaza/45">
              SAULO ARCHIVE
            </span>
          </div>

          {/* Scrollable interior with parallax header image */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="no-scrollbar flex-1 overflow-y-auto bg-parchment"
          >
            {work.uploadimg ? (
              <div className="relative h-60 sm:h-80 lg:h-96 w-full overflow-hidden bg-forest-dark">
                <img
                  ref={parallaxImgRef}
                  src={work.uploadimg}
                  alt={title}
                  className="h-full w-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent"
                />
              </div>
            ) : (
              <div className="flex h-48 w-full items-center justify-center bg-cream/80 text-sm text-ink-muted">
                {modalCopy.imageUnavailable}
              </div>
            )}

            {/* Editorial content sheet sliding cleanly over the parallax image */}
            <div className="relative z-10 -mt-5 rounded-t-3xl bg-parchment px-6 pt-7 pb-9 sm:px-10 sm:pt-9 sm:pb-11 shadow-[0_-10px_24px_rgba(25,23,20,0.12)]">
              <h2
                id="work-modal-title"
                className="text-center font-merriweather text-2xl sm:text-3xl font-bold text-forest"
              >
                {title}
              </h2>

              <div
                aria-hidden="true"
                className="mt-2 mb-6 flex items-center justify-center gap-2"
              >
                <span className="h-0.5 w-10 rounded-full bg-forest/25" />
                <span className="h-1.5 w-1.5 rounded-full bg-salmon" />
                <span className="h-0.5 w-10 rounded-full bg-forest/25" />
              </div>

              <p className="mx-auto max-w-3xl whitespace-pre-line text-center sm:text-left text-base sm:text-lg leading-relaxed text-ink-muted">
                {message}
              </p>

              <div
                className={`mx-auto mt-8 flex max-w-3xl flex-col sm:flex-row items-center gap-4 border-t border-forest/15 pt-6 ${
                  technologies.length > 0 ? "justify-between" : "justify-center"
                }`}
              >
                {technologies.length > 0 && (
                  <div
                    aria-label={modalCopy.technologiesAria}
                    className="flex flex-wrap items-center justify-center sm:justify-start gap-2"
                  >
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-forest/15 bg-cream px-3 py-1 text-xs font-medium text-forest"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {work.gitlink && (
                  <a
                    href={work.gitlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-transparent bg-salmon px-7 py-2.5 text-sm sm:text-base font-semibold text-white shadow-ghibli transition-all duration-200 hover:-translate-y-0.5 hover:bg-rojito active:border-rojito active:bg-white active:text-rojito"
                  >
                    <span>{modalCopy.visitProject}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Thin bottom filmstrip edge */}
          <div className="h-2.5 shrink-0 border-t border-white/10 bg-[#191714]" />
        </div>

        {/* Right vertical 35mm sprocket column */}
        <div
          aria-hidden="true"
          className="film-sprockets-vertical hidden sm:block shrink-0 border-l border-white/10"
        />
      </div>
    </div>,
    document.body
  );
}
