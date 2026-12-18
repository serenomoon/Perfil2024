"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Screen } from "../../../shared/layout/Screen";
import { LoadingSpinner } from "../../../shared/ui/LoadingSpinner";
import { useWorkBySlug } from "../hooks/useWorkBySlug";

export function WorkDetailView() {
  const params = useParams();
  const rawSlug = Array.isArray(params?.workslug)
    ? params.workslug[0]
    : params?.workslug || "";

  const { status, work, retry } = useWorkBySlug(rawSlug);

  return (
    <Screen className="relative bg-forest-dark">
      <img
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src="/img/webback.jpg"
        alt=""
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-forest-dark/45 pointer-events-none"
      />

      <div className="relative z-10 flex flex-1 justify-center items-center w-full px-4 sm:px-6 pt-24 pb-12">
        {status === "loading" && <LoadingSpinner label="Cargando" />}

        {status === "error" && (
          <div
            role="alert"
            className="w-full max-w-md mx-auto rounded-3xl border border-mostaza/25 bg-parchment/95 p-8 shadow-ghibli-lg backdrop-blur-md flex flex-col justify-center items-center gap-4 text-center"
          >
            <p className="text-ink-muted text-base sm:text-lg">
              No se pudo cargar este trabajo en este momento.
            </p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center justify-center rounded-full bg-salmon hover:bg-rojito active:bg-white active:text-rojito border-2 border-transparent active:border-rojito text-white font-semibold px-7 py-2.5 shadow-ghibli transition-all hover:-translate-y-0.5"
            >
              Reintentar
            </button>
          </div>
        )}

        {status === "not-found" && (
          <div className="w-full max-w-md mx-auto rounded-3xl border border-mostaza/25 bg-parchment/95 p-8 shadow-ghibli-lg backdrop-blur-md flex flex-col justify-center items-center gap-4 text-center">
            <h2 className="font-merriweather text-2xl font-bold text-forest">
              Trabajo no encontrado
            </h2>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center rounded-full bg-salmon hover:bg-rojito text-white font-semibold px-7 py-2.5 shadow-ghibli transition-all hover:-translate-y-0.5"
            >
              Volver a Trabajos
            </Link>
          </div>
        )}

        {status === "success" && work && (
          <article className="w-full max-w-3xl mx-auto my-8 rounded-3xl border border-mostaza/25 bg-parchment/95 p-6 sm:p-10 shadow-ghibli-lg backdrop-blur-md">
            {work.uploadimg ? (
              <img
                src={work.uploadimg}
                alt={work.titleesp}
                className="max-h-[420px] w-full rounded-2xl object-contain bg-cream/70 p-2 shadow-sm"
              />
            ) : (
              <div className="flex justify-center items-center h-56 w-full rounded-2xl bg-cream/70 px-4 text-center">
                <span className="text-sm text-ink-muted">
                  Imagen no disponible
                </span>
              </div>
            )}

            <h1 className="font-merriweather text-2xl sm:text-3xl font-bold text-forest text-center mt-6">
              {work.titleesp}
            </h1>

            <p className="text-ink-muted text-base sm:text-lg leading-relaxed mt-4 whitespace-pre-line">
              {work.messageesp}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href={work.gitlink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-salmon hover:bg-rojito active:bg-white active:text-rojito border-2 border-transparent active:border-rojito text-white font-semibold px-8 py-3 shadow-ghibli transition-all hover:-translate-y-0.5"
              >
                Ir a ver
              </a>
              <Link
                href="/jobs"
                className="inline-flex items-center justify-center rounded-full border border-forest/15 bg-white/80 hover:bg-white hover:border-salmon/45 text-forest/80 hover:text-salmon font-medium px-6 py-3 transition-colors"
              >
                ← Volver a trabajos
              </Link>
            </div>
          </article>
        )}
      </div>
    </Screen>
  );
}
