import { useMemo, useState } from "react";
import desktop1 from "../assets/productimages/desktop1.jpg";
import desktop2 from "../assets/productimages/desktop2.jpg";
import desktop3 from "../assets/productimages/desktop3.jpg";
import desktop4 from "../assets/productimages/desktop4.jpg";

export default function ProductInformation() {
  const images = useMemo(() => [desktop1, desktop2, desktop3, desktop4], []);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState(null);

  const clampedSelectedIndex = images.length
    ? Math.min(selectedIndex, images.length - 1)
    : 0;

  const activeIndex = hoverIndex ?? clampedSelectedIndex;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-white/55 backdrop-blur-xl shadow-sm ring-1 ring-slate-200/60 p-4 sm:p-6">
            <div className="group relative overflow-hidden rounded-2xl bg-white/30 ring-1 ring-white/20">
              <img
                src={images[activeIndex]}
                alt={`Product image ${activeIndex + 1}`}
                className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(650px_circle_at_20%_0%,rgba(59,130,246,0.14),transparent_55%),radial-gradient(500px_circle_at_100%_110%,rgba(15,23,42,0.10),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {images.map((src, index) => (
                <button
                  key={`${src}-${index}`}
                  type="button"
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  onFocus={() => setHoverIndex(index)}
                  onBlur={() => setHoverIndex(null)}
                  onClick={() => setSelectedIndex(index)}
                  className={`overflow-hidden rounded-xl ring-1 transition ${
                    clampedSelectedIndex === index
                      ? "ring-blue-500 shadow-[0_0_0_3px_rgba(59,130,246,0.14)]"
                      : "ring-slate-200/70 hover:ring-slate-300"
                  }`}
                  aria-label={`Show image ${index + 1}`}
                >
                  <img src={src} alt="" className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-6">
          <div className="rounded-2xl bg-white/85 shadow-sm ring-1 ring-slate-200 p-5 sm:p-6">
            <p className="text-xs font-medium tracking-wide text-slate-500">Electronics</p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-semibold text-slate-900">Apple iPhone 15</h1>
            <p className="mt-2 text-sm text-slate-600">128GB Storage</p>

            <p className="mt-6 text-3xl font-semibold text-slate-900">$799</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add to Cart
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Buy Now
              </button>
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-600">
              Latest Apple smartphone with A17 chip and advanced camera system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
