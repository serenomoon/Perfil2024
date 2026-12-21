"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import {
  playRandomFilmReelSound,
  startFilmReelSpinSound,
  stopFilmReelSpinSound,
} from "../../../shared/lib/viewMasterSound";
import { useWorks } from "../hooks/useWorks";
import {
  getLocalizedWorkMessage,
  getLocalizedWorkTitle,
  truncateDescription,
} from "../lib/workHelpers";
import { FilmReelFrame } from "./FilmReelFrame";
import { WorkCardSkeletonGrid } from "./WorkCardSkeleton";
import { WorkDetailModal } from "./WorkDetailModal";

const SLIDE_SETTLE_MS = 520;
const VISIBLE_SPIN_MS = 1100;
const BRAKE_SETTLE_MS = 1120;
const DRAG_START_PX = 8;
const FLICK_VELOCITY_THRESHOLD = 0.28; // px/ms
const INERTIA_PROJECTION_MS = 260;

function BlankFilmFrame({ img, label }) {
  return (
    <div
      aria-hidden="true"
      className="-scale-x-100 opacity-50 pointer-events-none relative flex h-64 sm:h-72 w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#24211d] select-none shadow-[inset_0_0_26px_rgba(14,12,10,0.6)]"
    >
      <img
        src={img}
        alt=""
        draggable={false}
        className="h-full w-full object-cover [filter:contrast(0.92)_saturate(0.72)_brightness(0.94)]"
      />
      {/* Subtle faded vintage 35mm film sheen & vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-parchment/15 via-transparent to-black/45" />
      <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.25em] text-mostaza/75 backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}

function ActiveFilmSlide({ work, lang, copy, frameNumber, isSliding, onOpen }) {
  const title = getLocalizedWorkTitle(work, lang);
  const message = getLocalizedWorkMessage(work, lang);

  return (
    <div className="relative sm:h-72 z-20">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${copy.openDetailAria} ${title}`}
        className={`flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-mostaza/30 bg-white text-left shadow-ghibli-lg transition-all duration-500 ease-out sm:absolute sm:inset-x-0 sm:top-0 active:opacity-95 ${isSliding
          ? "pointer-events-none"
          : "group hover:-translate-y-1 hover:border-salmon/60"
          }`}
      >
        <div className="work-card-header relative h-64 sm:h-72 w-full overflow-hidden bg-forest-dark">
          <img
            src={work.uploadimg}
            alt={title}
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/35 to-transparent"
          />
          <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-mostaza/90 backdrop-blur-sm">
            {frameNumber}
          </span>
          <div className="absolute inset-x-0 bottom-0 p-5 pb-6">
            <h3 className="font-merriweather text-xl sm:text-2xl font-bold leading-snug text-mostaza drop-shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5">
              {title}
            </h3>
          </div>
        </div>

        <div className="grid grid-rows-[1fr] sm:grid-rows-[0fr] sm:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
          <div className="overflow-hidden">
            <div className="px-6 py-4">
              <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                {truncateDescription(message, 150)}
              </p>
              <span className="work-card-cta mt-3 inline-block border-b border-transparent text-xs font-bold uppercase tracking-wider text-salmon group-hover:border-salmon">
                {copy.viewProject} →
              </span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

function PeekingFilmSlide({ work, lang, copy, frameNumber, onSelect }) {
  const title = getLocalizedWorkTitle(work, lang);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${copy.viewSlideAria} ${title}`}
      className="group relative block h-64 sm:h-72 w-full cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-forest-dark text-left opacity-60 transition-all duration-300 hover:opacity-90 hover:border-mostaza/45"
    >
      <img
        src={work.uploadimg}
        alt={title}
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/15"
      />
      <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-mostaza/75">
        {frameNumber}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="truncate font-merriweather text-base sm:text-lg font-semibold text-parchment/90">
          {title}
        </p>
      </div>
    </button>
  );
}

export function WorksListSection() {
  const { lang, t } = useLanguage();
  const listCopy = t.works.list;
  const { status, works, fromCache, retry } = useWorks();
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const [hasReachedReel, setHasReachedReel] = useState(false);
  const [reelReadyToReveal, setReelReadyToReveal] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedModal, setSelectedModal] = useState(null);
  const [isSliding, setIsSliding] = useState(false);
  const [isBraking, setIsBraking] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [transitionMs, setTransitionMs] = useState(500);
  const hasPlayedBrakeRef = useRef(false);
  const slideTimerRef = useRef(null);
  const dragStateRef = useRef(null);
  const suppressClickUntilRef = useRef(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasReachedReel(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (slideTimerRef.current) {
        window.clearTimeout(slideTimerRef.current);
      }
      stopFilmReelSpinSound();
    };
  }, []);

  // Once the user scrolls to the reel, allow a brief visible spin before revealing loaded works
  useEffect(() => {
    if (!hasReachedReel) return;

    const timerId = window.setTimeout(() => {
      setReelReadyToReveal(true);
    }, VISIBLE_SPIN_MS);

    return () => window.clearTimeout(timerId);
  }, [hasReachedReel]);

  const showLoadingReel =
    !fromCache &&
    (status === "loading" ||
      (status === "success" && (!hasReachedReel || !reelReadyToReveal)));

  // Play carrete_full.mp3 ONLY while user is actually viewing the spinning reel
  useEffect(() => {
    if (hasReachedReel && showLoadingReel) {
      startFilmReelSpinSound();
    } else {
      stopFilmReelSpinSound();
    }
  }, [hasReachedReel, showLoadingReel]);

  // Trigger smooth projector brake when real slides reveal after a real DB fetch
  useEffect(() => {
    if (
      !fromCache &&
      !showLoadingReel &&
      status === "success" &&
      works.length > 0 &&
      !hasPlayedBrakeRef.current
    ) {
      hasPlayedBrakeRef.current = true;
      if (slideTimerRef.current) {
        window.clearTimeout(slideTimerRef.current);
      }

      setIsBraking(true);
      setIsSliding(true);
      playRandomFilmReelSound();

      slideTimerRef.current = window.setTimeout(() => {
        setIsBraking(false);
        setIsSliding(false);
        slideTimerRef.current = null;
      }, BRAKE_SETTLE_MS);
    }
  }, [showLoadingReel, status, works.length]);

  const totalSlides = works.length;
  const safeIndex = totalSlides > 0 ? Math.min(activeIndex, totalSlides - 1) : 0;

  const goToSlide = (nextIndex, customDurationMs = 500) => {
    const clampedIndex = Math.max(0, Math.min(totalSlides - 1, nextIndex));
    if (clampedIndex === safeIndex) {
      return;
    }

    if (slideTimerRef.current) {
      window.clearTimeout(slideTimerRef.current);
    }

    setTransitionMs(customDurationMs);
    setIsSliding(true);
    setActiveIndex(clampedIndex);
    playRandomFilmReelSound();

    slideTimerRef.current = window.setTimeout(() => {
      setIsSliding(false);
      slideTimerRef.current = null;
    }, Math.max(SLIDE_SETTLE_MS, customDurationMs + 20));
  };

  const getSlideWidthPx = () => {
    const viewport = viewportRef.current;
    if (!viewport) return 500;
    const rawVar = window
      .getComputedStyle(viewport)
      .getPropertyValue("--slide-w")
      .trim();
    const pct = Number.parseFloat(rawVar) || 50;
    return Math.max(200, (viewport.clientWidth * pct) / 100);
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
      slideWidth: getSlideWidthPx(),
      isHorizontal: false,
      captured: false,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;

    if (!drag.isHorizontal) {
      if (
        Math.abs(deltaX) > DRAG_START_PX &&
        Math.abs(deltaX) > Math.abs(deltaY) * 1.15
      ) {
        drag.isHorizontal = true;
        setIsDragging(true);
        if (viewportRef.current && !drag.captured) {
          try {
            viewportRef.current.setPointerCapture(event.pointerId);
            drag.captured = true;
          } catch {
            // Ignore capture errors on synthetic events
          }
        }
      } else {
        return;
      }
    }

    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    const instantVel = (event.clientX - drag.lastX) / dt;
    // Exponential smoothing for clean flick velocity
    drag.velocity = drag.velocity * 0.65 + instantVel * 0.35;
    drag.lastX = event.clientX;
    drag.lastTime = now;

    // Free 1:1 drag inside reel bounds, soft rubber-band resistance past start/end
    const maxRightOffset = safeIndex * drag.slideWidth;
    const maxLeftOffset = -((totalSlides - 1 - safeIndex) * drag.slideWidth);

    let effectiveOffset = deltaX;
    if (deltaX > maxRightOffset) {
      effectiveOffset = maxRightOffset + (deltaX - maxRightOffset) * 0.26;
    } else if (deltaX < maxLeftOffset) {
      effectiveOffset = maxLeftOffset + (deltaX - maxLeftOffset) * 0.26;
    }

    setDragOffsetPx(effectiveOffset);
  };

  const finishDrag = (event) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (drag.captured && viewportRef.current) {
      try {
        viewportRef.current.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore release errors
      }
    }

    const deltaX = event.clientX - drag.startX;
    const wasHorizontal = drag.isHorizontal;
    const velocity = drag.velocity;
    const slideWidth = drag.slideWidth;

    dragStateRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);

    if (!wasHorizontal) return;

    suppressClickUntilRef.current = Date.now() + 280;

    // Project final resting position using drag distance + flick inertia
    const projectedDelta = deltaX + velocity * INERTIA_PROJECTION_MS;
    let slideDelta = Math.round(-projectedDelta / slideWidth);

    // Ensure a quick short flick still advances at least 1 slide
    if (slideDelta === 0 && Math.abs(velocity) >= FLICK_VELOCITY_THRESHOLD) {
      slideDelta = velocity < 0 ? 1 : -1;
    }

    const targetIndex = Math.max(
      0,
      Math.min(totalSlides - 1, safeIndex + slideDelta)
    );
    const slidesJumped = Math.abs(targetIndex - safeIndex);

    if (slidesJumped > 0) {
      const momentumDuration = Math.min(920, 480 + (slidesJumped - 1) * 140);
      goToSlide(targetIndex, momentumDuration);
    } else {
      setTransitionMs(380);
    }
  };

  // Track has a blank leader at index 0, real works at 1..N, and a blank trailer at N+1
  const trackItems = totalSlides > 0 ? [null, ...works, null] : [];
  const currentFrameCode = `${String(safeIndex + 1).padStart(2, "0")} / ${String(
    totalSlides
  ).padStart(2, "0")}`;

  const sprocketIndicators =
    totalSlides > 1 ? (
      <div
        role="tablist"
        aria-label={listCopy.slidesAria}
        className="flex h-[24px] items-center gap-[18px] bg-[#191714] px-[9px]"
      >
        {works.map((work, idx) => {
          const isActive = idx === safeIndex;
          const localizedTitle = getLocalizedWorkTitle(work, lang);
          return (
            <button
              key={`sprocket-${work.id ?? idx}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${listCopy.viewWorkAria} ${localizedTitle}`}
              title={localizedTitle}
              onClick={() => goToSlide(idx)}
              className={`h-[14px] w-[14px] rounded-[3px] transition-all duration-300 cursor-pointer ${isActive
                ? "bg-salmon scale-110 ring-2 ring-mostaza/80 shadow-[0_0_8px_rgba(248,97,90,0.65)]"
                : "bg-[#6b655e] hover:bg-mostaza hover:scale-110"
                }`}
            />
          );
        })}
      </div>
    ) : null;

  return (
    <section ref={sectionRef} className="bg-parchment pt-12 pb-0 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="font-sacramento text-5xl sm:text-6xl text-salmon text-center">
          {listCopy.heading}
        </h2>

        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="h-0.5 w-12 rounded-full bg-forest/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-salmon" />
          <span className="h-0.5 w-12 rounded-full bg-forest/30" />
        </div>

        <p className="text-ink-muted text-center max-w-xl mx-auto mt-2 mb-8">
          {listCopy.cinemaPrefix}
          <strong>{listCopy.cinemaBold}</strong>
          {listCopy.cinemaSuffix}
        </p>
      </div>

      {showLoadingReel && (
        <WorkCardSkeletonGrid
          spinning={hasReachedReel}
          frameLabel={listCopy.loadingReelLabel}
          loadingAria={listCopy.loadingAria}
        />
      )}

      {status === "error" && (
        <div className="px-4">
          <div
            role="alert"
            className="mx-auto max-w-md rounded-2xl border border-forest/15 bg-white p-6 shadow-ghibli flex flex-col items-center justify-center gap-4 text-center"
          >
            <p className="text-ink-muted text-base">{listCopy.errorText}</p>
            <button
              type="button"
              onClick={retry}
              className="rounded-full bg-salmon hover:bg-rojito text-white font-semibold px-6 py-2.5 shadow-ghibli transition-colors"
            >
              {listCopy.retry}
            </button>
          </div>
        </div>
      )}

      {status === "success" && totalSlides === 0 && (
        <div className="px-4">
          <div className="mx-auto max-w-md rounded-2xl border border-forest/15 bg-white py-10 px-6 text-center shadow-ghibli">
            <p className="text-ink-muted">{listCopy.emptyText}</p>
          </div>
        </div>
      )}

      {!showLoadingReel && status === "success" && totalSlides > 0 && (
        <FilmReelFrame
          frameLabel={`FRAME ${currentFrameCode}`}
          bottomTrack={sprocketIndicators}
        >
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            className="filmstrip-viewport w-full overflow-x-clip touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            <div className={isBraking ? "animate-film-brake" : ""}>
              <div
                className="flex items-start"
                style={{
                  transition: isDragging
                    ? "none"
                    : `transform ${transitionMs}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                  transform: `translateX(calc(50% - (var(--slide-w) * ${safeIndex + 1.5
                    }) + ${dragOffsetPx.toFixed(1)}px))`,
                }}
              >
              {trackItems.map((item, trackIdx) => {
                const isLeader = trackIdx === 0;
                const isTrailer = trackIdx === trackItems.length - 1;
                const workIdx = trackIdx - 1;
                const isActive =
                  !isLeader && !isTrailer && workIdx === safeIndex;
                const frameNumber = `${String(workIdx + 1).padStart(2, "0")}A`;

                return (
                  <div
                    key={
                      isLeader
                        ? "film-leader"
                        : isTrailer
                          ? "film-trailer"
                          : item.id ?? item.titleesp ?? workIdx
                    }
                    className="shrink-0 px-2.5 sm:px-4"
                    style={{ width: "var(--slide-w)" }}
                  >
                    {isLeader ? (
                      <BlankFilmFrame
                        img="/img/diapositiva1.jpeg"
                        label={listCopy.leaderLabel}
                      />
                    ) : isTrailer ? (
                      <BlankFilmFrame
                        img="/img/diapositiva2.jpeg"
                        label={listCopy.trailerLabel}
                      />
                    ) : isActive ? (
                      <ActiveFilmSlide
                        work={item}
                        lang={lang}
                        copy={listCopy}
                        frameNumber={frameNumber}
                        isSliding={isSliding || isDragging}
                        onOpen={() => {
                          if (Date.now() < suppressClickUntilRef.current) return;
                          playRandomFilmReelSound();
                          setSelectedModal({ work: item, frameNumber });
                        }}
                      />
                    ) : (
                      <PeekingFilmSlide
                        work={item}
                        lang={lang}
                        copy={listCopy}
                        frameNumber={frameNumber}
                        onSelect={() => {
                          if (Date.now() < suppressClickUntilRef.current) return;
                          goToSlide(workIdx);
                        }}
                      />
                    )}
                  </div>
                );
              })}
              </div>
            </div>
          </div>
        </FilmReelFrame>
      )}

      <WorkDetailModal
        work={selectedModal?.work ?? null}
        frameNumber={selectedModal?.frameNumber ?? ""}
        onClose={() => setSelectedModal(null)}
      />
    </section>
  );
}
