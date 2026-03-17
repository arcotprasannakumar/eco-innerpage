import { useMemo, useState } from "react";

export default function ProductGallery({ title, images }) {
  const safeImages = useMemo(() => (Array.isArray(images) ? images.filter(Boolean) : []), [images]);
  const [selectedIndex, setSelectedIndex] = useState(0); // click locks
  const [hoverIndex, setHoverIndex] = useState(null); // hover previews

  const clampedSelectedIndex = safeImages.length
    ? Math.min(selectedIndex, safeImages.length - 1)
    : 0;

  const activeIndex = hoverIndex ?? clampedSelectedIndex;
  const activeSrc = safeImages[activeIndex] ?? safeImages[0];

  return (
    <section className="rounded-2xl bg-white/55 backdrop-blur-xl shadow-sm ring-1 ring-slate-200/60 p-4 sm:p-6">
      <div className="group relative overflow-hidden rounded-2xl bg-white/30 ring-1 ring-white/20">
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={title || "Product image"}
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="aspect-square w-full" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(650px_circle_at_20%_0%,rgba(59,130,246,0.14),transparent_55%),radial-gradient(500px_circle_at_100%_110%,rgba(15,23,42,0.10),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-slate-900/10" />
      </div>

      {safeImages.length > 1 ? (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {safeImages.slice(0, 8).map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
              onFocus={() => setHoverIndex(index)}
              onBlur={() => setHoverIndex(null)}
              onClick={() => setSelectedIndex(index)}
              className={`overflow-hidden rounded-xl bg-white/55 backdrop-blur-xl ring-1 transition ${
                index === clampedSelectedIndex
                  ? "ring-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.14)]"
                  : "ring-slate-200/70 hover:ring-slate-300"
              }`}
              aria-label={`Show image ${index + 1}`}
            >
              <img src={src} alt="" className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
