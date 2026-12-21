"use client";

import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { Screen } from "../../../shared/layout/Screen";
import { MediaOverlayCard } from "../../../shared/ui/MediaOverlayCard";
import { ABOUT_HOBBY_MEDIA } from "../data/aboutContent";
import { HobbiesHeading } from "./HobbiesHeading";
import { KikiCvBanner } from "./KikiCvBanner";

export function AboutView() {
  const { t } = useLanguage();
  const { bio, education, hobbies } = t.about;

  return (
    <Screen className="bg-parchment">
      <div className="w-full overflow-x-hidden bg-parchment">
        {/* Animated day / afternoon crossfade banner */}
        <section className="relative flex h-80 sm:h-96 pt-16 w-full items-center justify-center overflow-hidden px-4">
          <img
            src="/img/abouttarde.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src="/img/aboutdia.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover animate-about-dia"
          />
          <img
            src="/img/abouttarde.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover animate-about-tarde"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-parchment to-transparent"
          />

          <img
            src="/img/saulo.png"
            alt="Saulo Fernández"
            className="relative z-20 h-36 w-36 sm:h-44 sm:w-44 object-contain drop-shadow-[0_10px_18px_rgba(31,54,45,0.45)] animate-ghibli-float-subtle"
          />
        </section>

        {/* Editorial bio + education split section */}
        <section className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 pb-20 sm:pb-24">
          <div className="flex flex-col items-center text-center">
            <h1 className="font-sacramento text-5xl sm:text-6xl text-salmon">
              {t.about.heading}
            </h1>
            <div
              aria-hidden="true"
              className="mt-1 mb-7 flex items-center justify-center gap-2"
            >
              <span className="h-px w-16 bg-salmon/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-salmon" />
              <span className="h-px w-16 bg-salmon/50" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 xl:col-span-8 rounded-2xl border border-forest/15 border-l-4 border-l-salmon bg-white/95 p-6 sm:p-8 shadow-ghibli flex flex-col justify-center gap-4">
              <p className="text-lg sm:text-xl font-semibold leading-snug text-forest">
                {bio.lead}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                {bio.body}
              </p>
              <p className="pt-1 font-merriweather text-base sm:text-lg text-salmon">
                {bio.punchline}
              </p>
            </div>

            <aside className="lg:col-span-5 xl:col-span-4 rounded-2xl border border-forest/15 bg-cream/90 p-6 shadow-ghibli flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-salmon">
                    {education.sectionLabel}
                  </p>
                  <span className="rounded-full bg-mostaza/50 px-3 py-0.5 text-xs font-semibold text-forest">
                    {education.year}
                  </span>
                </div>
                <h2 className="mt-3 font-merriweather text-xl font-bold leading-snug text-forest">
                  {education.degree}
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted">
                  {education.institution} · {education.location}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {education.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-forest/10 bg-white/90 px-3 py-1 text-xs text-ink-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* Hobbies postcard grid */}
        <section className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 pt-0 pb-20 sm:pb-24">
          <HobbiesHeading />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_HOBBY_MEDIA.map((hobby, index) => {
              const copy = hobbies.items[hobby.id];
              return (
                <MediaOverlayCard
                  key={hobby.id}
                  img={hobby.img}
                  title={copy.title}
                  description={copy.description}
                  tiltDirection={index % 2 === 0 ? "left" : "right"}
                />
              );
            })}
          </div>
        </section>

        <KikiCvBanner />
      </div>
    </Screen>
  );
}
