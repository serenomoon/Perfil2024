export function MediaOverlayCard({
  img,
  title,
  description,
  tiltDirection = "left",
}) {
  const hoverTiltClass =
    tiltDirection === "right"
      ? "hover:rotate-[1.25deg]"
      : "hover:-rotate-[1.25deg]";

  return (
    <article
      className={`group flex origin-center flex-col overflow-hidden rounded-2xl border border-forest/[0.12] bg-white shadow-ghibli transition-all duration-500 ease-out hover:-translate-y-1.5 ${hoverTiltClass} hover:border-salmon/40 hover:shadow-ghibli-lg`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-forest-dark">
        <img
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={img}
          alt={title}
        />
      </div>

      <div className="flex flex-1 flex-col border-t border-forest/10 bg-white p-5 sm:p-6">
        <div className="border-l-4 border-salmon pl-3">
          <h3 className="font-merriweather text-lg sm:text-xl font-bold text-forest transition-colors group-hover:text-salmon">
            {title}
          </h3>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>
    </article>
  );
}
