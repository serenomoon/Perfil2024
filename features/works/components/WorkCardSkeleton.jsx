import { FilmReelFrame } from "./FilmReelFrame";

const SKELETON_SLIDES = Array.from({ length: 8 }, (_, index) => index);

export function WorkCardSkeletonGrid({
  spinning = true,
  frameLabel = "CARGANDO ROLLO...",
  loadingAria = "Cargando trabajos",
}) {
  return (
    <FilmReelFrame frameLabel={frameLabel} spinning={spinning}>
      <div
        role="status"
        aria-label={loadingAria}
        className="filmstrip-viewport w-full overflow-x-clip"
      >
        <div
          className={`flex w-full items-start ${
            spinning ? "animate-film-fast-spin" : ""
          }`}
        >
          {SKELETON_SLIDES.map((index) => (
            <div
              key={`reel-skeleton-${index}`}
              className="shrink-0 px-2.5 sm:px-4"
              style={{ width: "var(--slide-w)" }}
            >
              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#34302a] via-[#282520] to-[#1c1a17] blur-[0.8px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="/img/susuwatari.png"
                    alt=""
                    aria-hidden="true"
                    className="h-10 w-10 object-contain opacity-30"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent p-5 pb-6">
                  <div className="h-6 w-2/5 rounded-full bg-mostaza/35" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </FilmReelFrame>
  );
}
