"use client";

import { useLanguage } from "../../../shared/i18n/LanguageContext";
import { Screen } from "../../../shared/layout/Screen";
import { SKILL_PILLARS } from "../data/skillsContent";
import { BaronDialogueFooter } from "./BaronDialogueFooter";
import { WorksListSection } from "./WorksListSection";

export function WorksView() {
  const { t } = useLanguage();
  const { works } = t;

  return (
    <Screen className="bg-[#07061c]">
      <div className="bg-[#07061c] w-full overflow-x-hidden">
        <div className="flex flex-col justify-center items-center w-full">
          <div className="relative h-72 sm:h-80 md:h-96 w-full overflow-hidden">
            <img
              src="/img/worksback.jpg"
              alt={works.heroAlt}
              className="w-full h-full object-cover block"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-forest-dark/30 via-transparent to-[#07061c]"
            />
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 pt-16 text-center">
              <h1 className="font-sacramento text-6xl sm:text-7xl text-mostaza poster-title-outline animate-ghibli-float">
                {works.heroTitle}
              </h1>

              <div className="flex flex-row items-center justify-center gap-2 my-2">
                <span className="h-0.5 w-10 rounded-full bg-mostaza/75" />
                <span className="h-1.5 w-1.5 rounded-full bg-salmon" />
                <span className="h-0.5 w-10 rounded-full bg-mostaza/75" />
              </div>

              <p className="inline-flex items-center rounded-full border border-mostaza/50 bg-forest/80 px-4 py-1 text-xs sm:text-sm font-medium text-mostaza shadow-md backdrop-blur-sm">
                {works.heroBadge}
              </p>
            </div>
          </div>

          <div
            className="relative w-full overflow-hidden"
            style={{
              background: "linear-gradient(180deg, #07061c 0%, #5babf2 100%)",
            }}
          >
            <img
              className="absolute top-0 right-0 left-0 opacity-70 w-full h-[300px] object-cover pointer-events-none"
              src="/img/stars.png"
              alt=""
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8">
              <h2 className="font-merriweather text-2xl sm:text-3xl text-mostaza poster-subtitle-outline text-center">
                {works.skillsIntro.heading}
              </h2>

              <p className="max-w-3xl mx-auto text-center text-parchment/90 text-base sm:text-lg leading-relaxed mt-3 mb-8">
                {works.skillsIntro.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SKILL_PILLARS.map((pillar) => {
                  const localizedPillar =
                    works.skillPillars[pillar.id] ?? pillar;

                  return (
                    <article
                      key={pillar.id}
                      className="rounded-2xl border border-mostaza/20 bg-forest-dark/65 p-6 backdrop-blur-md shadow-ghibli hover:border-mostaza/50 transition-colors flex flex-col"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-merriweather text-lg sm:text-xl font-semibold text-mostaza">
                          {localizedPillar.title}
                        </h3>
                        {localizedPillar.badge && (
                          <span className="bg-salmon text-white text-xs font-medium px-2.5 py-0.5 rounded-full">
                            {localizedPillar.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-parchment/85 mt-2 leading-relaxed">
                        {localizedPillar.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {localizedPillar.skills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-parchment/15 border border-mostaza/20 text-parchment text-xs sm:text-sm font-medium px-3 py-1 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="relative flex flex-col justify-end w-full overflow-hidden">
              <div className="absolute top-0 left-0 w-full flex flex-row animate-cloud-scroll pointer-events-none">
                <img
                  src="/img/bigcloud.png"
                  alt=""
                  className="w-full shrink-0 h-auto object-contain"
                />
                <img
                  src="/img/bigcloud.png"
                  alt=""
                  className="w-full shrink-0 h-auto object-contain"
                />
                <img
                  src="/img/bigcloud.png"
                  alt=""
                  className="w-full shrink-0 h-auto object-contain"
                />
              </div>
              <img
                src="/img/workviewback.png"
                alt=""
                className="relative z-10 w-full h-auto block object-contain"
              />
            </div>
          </div>

          <WorksListSection />

          <BaronDialogueFooter />
        </div>
      </div>
    </Screen>
  );
}
