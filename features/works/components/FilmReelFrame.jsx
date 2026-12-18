export function FilmReelFrame({
  children,
  frameLabel,
  bottomTrack,
  spinning = false,
  className = "",
}) {
  const sprocketMotion = spinning ? "film-sprockets-fast" : "";

  return (
    <div
      className={`relative w-full bg-[#221f1b] border-y border-black/50 shadow-ghibli-lg ${className}`}
    >
      {/* Continuous full-width top 35mm sprocket track */}
      <div
        className={`film-sprockets ${sprocketMotion} w-full border-b border-white/10`}
      />

      {/* Film edge markings */}
      {frameLabel && (
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 pt-2 text-[10px] font-mono uppercase tracking-[0.25em] text-mostaza/55 select-none">
          <span>35MM · {frameLabel}</span>
          <span>SAULO ARCHIVE</span>
        </div>
      )}

      {/* Continuous filmstrip content (z-20 so unfolded hover drawers always paint above the bottom sprocket track) */}
      <div className="relative z-20 py-5 sm:py-6">{children}</div>

      {/* Continuous full-width bottom 35mm sprocket track (split cleanly around interactive indicators so no sprocket is ever clipped) */}
      {bottomTrack ? (
        <div className="relative z-10 flex h-[24px] w-full items-center border-t border-white/10 bg-[#191714]">
          <div aria-hidden="true" className="film-sprockets-rtl flex-1" />
          <div className="shrink-0">{bottomTrack}</div>
          <div aria-hidden="true" className="film-sprockets flex-1" />
        </div>
      ) : (
        <div
          className={`film-sprockets ${sprocketMotion} w-full border-t border-white/10`}
        />
      )}
    </div>
  );
}
