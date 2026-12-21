"use client";

import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { Screen } from "../../../shared/layout/Screen";

export function HomeView() {
  const { t } = useLanguage();

  return (
    <Screen className="relative overflow-hidden h-[calc(100dvh-4rem)] !min-h-[calc(100dvh-4rem)] md:h-dvh md:!min-h-dvh">
      {/* 3-layer day / afternoon / night crossfade animation */}
      <img
        src="/img/dia.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <img
        id="dia"
        src="/img/dia.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover animate-home-dia"
      />
      <img
        id="tarde"
        src="/img/tarde.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover animate-home-tarde"
      />
      <img
        id="noche"
        src="/img/noche.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover animate-home-noche"
      />

      {/* Light natural vignette so the illustration stays vivid while text remains readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-black/20 via-transparent to-black/35"
      />

      {/* Centered floating storybook presentation directly over the landscape */}
      <div className="relative z-10 mx-auto flex flex-1 w-full max-w-4xl flex-col items-center justify-center px-4 text-center sm:px-8">
        <img
          src="/img/favicon.png"
          alt="Saulo Fernández"
          className="h-28 w-28 sm:h-36 sm:w-36 object-contain png-outline-mostaza animate-ghibli-float"
        />

        <h1 className="mt-3 font-sacramento text-6xl sm:text-7xl md:text-8xl leading-none text-mostaza poster-title-outline animate-ghibli-float-delayed">
          {t.home.greeting}
        </h1>

        <p className="mt-3 font-merriweather text-lg sm:text-2xl text-white tracking-wide poster-subtitle-outline">
          {t.home.role}
        </p>

        <span className="mt-3 inline-flex items-center rounded-full border border-mostaza/50 bg-forest/80 px-4 py-1 text-xs sm:text-sm font-medium text-mostaza shadow-md backdrop-blur-sm">
          {t.home.degreeBadge}
        </span>
      </div>
    </Screen>
  );
}
