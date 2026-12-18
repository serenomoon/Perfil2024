"use client";

import { useEffect, useRef, useState } from "react";
import {
  playRandomFilmReelSound,
  startFilmReelSpinSound,
  stopFilmReelSpinSound,
} from "../../../shared/lib/viewMasterSound";
import { useWorks } from "../hooks/useWorks";
import { truncateDescription } from "../lib/workHelpers";
import { FilmReelFrame } from "./FilmReelFrame";
import { WorkCardSkeletonGrid } from "./WorkCardSkeleton";
import { WorkDetailModal } from "./WorkDetailModal";

const SLIDE_SETTLE_MS = 520;
const VISIBLE_SPIN_MS = 1100;
const BRAKE_SETTLE_MS = 1120;
const SWIPE_THRESHOLD_PX = 40;

function BlankFilmFrame({ img, label }) {
  return (
    <div
      aria-hidden="true"
      className="-scale-x-100 opacity-50 pointer-events-none relative flex h-64 sm:h-72 w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#24211d] select-none shadow-[inset_0_0_26px_rgba(14,12,10,0.6)]"
    >
      <img
        src={img}
        alt=""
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

function ActiveFilmSlide({ work, frameNumber, isSliding, onOpen }) {
  return (
    <div className="relative sm:h-72 z-20">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Abrir detalle de ${work.titleesp}`}
        className={`flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-mostaza/30 bg-white text-left shadow-ghibli-lg transition-all duration-500 ease-out sm:absolute sm:inset-x-0 sm:top-0 active:opacity-95 ${isSliding
          ? "pointer-events-none"
          : "group hover:-translate-y-1 hover:border-salmon/60"
          }`}
      >
        <div className="work-card-header relative h-64 sm:h-72 w-full overflow-hidden bg-forest-dark">
          <img
            src={work.uploadimg}
            alt={work.titleesp}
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
              {work.titleesp}
            </h3>
          </div>
        </div>

        <div className="grid grid-rows-[1fr] sm:grid-rows-[0fr] sm:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
          <div className="overflow-hidden">
            <div className="px-6 py-4">
              <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                {truncateDescription(work.messageesp, 150)}
              </p>
              <span className="work-card-cta mt-3 inline-block border-b border-transparent text-xs font-bold uppercase tracking-wider text-salmon group-hover:border-salmon">
                Ver proyecto →
              </span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

function PeekingFilmSlide({ work, frameNumber, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Ver diapositiva ${work.titleesp}`}
      className="group relative block h-64 sm:h-72 w-full cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-forest-dark text-left opacity-60 transition-all duration-300 hover:opacity-90 hover:border-mostaza/45"
    >
      <img
        src={work.uploadimg}
        alt={work.titleesp}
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
          {work.titleesp}
        </p>
      </div>
    </button>
  );
}

export function WorksListSection() {
  const { status, works, fromCache, retry } = useWorks();
  const sectionRef = useRef(null);
  const [hasReachedReel, setHasReachedReel] = useState(false);
  const [reelReadyToReveal, setReelReadyToReveal] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedModal, setSelectedModal] = useState(null);
  const [isSliding, setIsSliding] = useState(false);
  const [isBraking, setIsBraking] = useState(false);
  const hasPlayedBrakeRef = useRef(false);
  const slideTimerRef = useRef(null);
  const touchStartRef = useRef(null);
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

  const goToSlide = (nextIndex) => {
    if (nextIndex === safeIndex || nextIndex < 0 || nextIndex >= totalSlides) {
      return;
    }

    if (slideTimerRef.current) {
      window.clearTimeout(slideTimerRef.current);
    }

    setIsSliding(true);
    setActiveIndex(nextIndex);
    playRandomFilmReelSound();

    slideTimerRef.current = window.setTimeout(() => {
      setIsSliding(false);
      slideTimerRef.current = null;
    }, SLIDE_SETTLE_MS);
  };

  const handleTouchStart = (event) => {
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches?.[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      suppressClickUntilRef.current = Date.now() + 260;
      if (deltaX < 0) {
        goToSlide(safeIndex + 1);
      } else {
        goToSlide(safeIndex - 1);
      }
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
        aria-label="Diapositivas de trabajos"
        className="flex h-[24px] items-center gap-[18px] bg-[#191714] px-[9px]"
      >
        {works.map((work, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={`sprocket-${work.id ?? idx}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ver ${work.titleesp}`}
              title={work.titleesp}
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
          Algunos Trabajos
        </h2>

        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="h-0.5 w-12 rounded-full bg-forest/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-salmon" />
          <span className="h-0.5 w-12 rounded-full bg-forest/30" />
        </div>

        <p className="text-ink-muted text-center max-w-xl mx-auto mt-2 mb-8">
          ¿Podríamos decir que...<strong>es cine</strong>?
        </p>
      </div>

      {showLoadingReel && <WorkCardSkeletonGrid spinning={hasReachedReel} />}

      {status === "error" && (
        <div className="px-4">
          <div
            role="alert"
            className="mx-auto max-w-md rounded-2xl border border-forest/15 bg-white p-6 shadow-ghibli flex flex-col items-center justify-center gap-4 text-center"
          >
            <p className="text-ink-muted text-base">
              No se pudieron cargar los trabajos en este momento.
            </p>
            <button
              type="button"
              onClick={retry}
              className="rounded-full bg-salmon hover:bg-rojito text-white font-semibold px-6 py-2.5 shadow-ghibli transition-colors"
            >
              Reintentar
            </button>
          </div>
        </div>
      )}

      {status === "success" && totalSlides === 0 && (
        <div className="px-4">
          <div className="mx-auto max-w-md rounded-2xl border border-forest/15 bg-white py-10 px-6 text-center shadow-ghibli">
            <p className="text-ink-muted">
              Todavía no hay trabajos para mostrar.
            </p>
          </div>
        </div>
      )}

      {!showLoadingReel && status === "success" && totalSlides > 0 && (
        <FilmReelFrame
          frameLabel={`FRAME ${currentFrameCode}`}
          bottomTrack={sprocketIndicators}
        >
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="filmstrip-viewport w-full overflow-x-clip touch-pan-y"
          >
            <div className={isBraking ? "animate-film-brake" : ""}>
              <div
                className="flex items-start transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(calc(50% - (var(--slide-w) * ${safeIndex + 1.5
                    })))`,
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
                        label="INICIO · 35MM"
                      />
                    ) : isTrailer ? (
                      <BlankFilmFrame
                        img="/img/diapositiva2.jpeg"
                        label="FIN · 35MM"
                      />
                    ) : isActive ? (
                      <ActiveFilmSlide
                        work={item}
                        frameNumber={frameNumber}
                        isSliding={isSliding}
                        onOpen={() => {
                          if (Date.now() < suppressClickUntilRef.current) return;
                          playRandomFilmReelSound();
                          setSelectedModal({ work: item, frameNumber });
                        }}
                      />
                    ) : (
                      <PeekingFilmSlide
                        work={item}
                        frameNumber={frameNumber}
                        onSelect={() => goToSlide(workIdx)}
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
