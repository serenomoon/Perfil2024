"use client";

import Link from "next/link";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
import {
  buildWorkPath,
  getLocalizedWorkMessage,
  getLocalizedWorkTitle,
  truncateDescription,
} from "../lib/workHelpers";

export function WorkCard({ work }) {
  const { lang, t } = useLanguage();
  const title = getLocalizedWorkTitle(work, lang);
  const message = getLocalizedWorkMessage(work, lang);

  return (
    <Link
      href={buildWorkPath(work)}
      className="group sm:absolute sm:inset-x-0 sm:top-0 flex flex-col overflow-hidden rounded-2xl border border-forest/15 bg-white shadow-ghibli transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-salmon/45 hover:shadow-ghibli-lg active:opacity-90"
    >
      <div className="work-card-header relative h-48 w-full overflow-hidden bg-forest-dark">
        <img
          src={work.uploadimg}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/40 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 pb-5">
          <h3 className="font-merriweather text-lg sm:text-xl font-bold leading-snug text-mostaza drop-shadow-sm transition-transform duration-500 group-hover:-translate-y-0.5">
            {title}
          </h3>
        </div>
      </div>

      <div className="grid grid-rows-[1fr] sm:grid-rows-[0fr] sm:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
        <div className="overflow-hidden">
          <div className="px-5 py-4">
            <p className="text-sm leading-relaxed text-ink-muted">
              {truncateDescription(message, 110)}
            </p>
            <span className="work-card-cta mt-3 inline-block border-b border-transparent text-xs font-bold uppercase tracking-wider text-salmon group-hover:border-salmon">
              {t.works.list.viewProject} →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function AnimatedWorkCard({ work, index }) {
  return (
    <div
      className="animate-job-card work-card-slot relative sm:h-48"
      style={{ animationDelay: `${index * 250}ms` }}
    >
      <WorkCard work={work} />
    </div>
  );
}
