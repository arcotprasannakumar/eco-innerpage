import { formatMoney } from "../utils/format";

export default function RelatedProducts({ products = [] }) {
  if (!products?.length) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">You may also like</h2>
          <p className="mt-1 text-sm text-slate-600">Similar picks based on this product.</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.slice(0, 8).map((p) => (
          <div
            key={p.id}
            className="group overflow-hidden rounded-2xl bg-white/55 backdrop-blur-xl shadow-sm ring-1 ring-slate-200/60 hover:shadow-md transition"
          >
            <div className="relative bg-white/25 ring-1 ring-white/20 overflow-hidden">
              {p.images?.[0] ? (
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="aspect-square w-full" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_10%_0%,rgba(59,130,246,0.14),transparent_55%),radial-gradient(450px_circle_at_100%_110%,rgba(15,23,42,0.12),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
            <div className="p-4">
              <p className="text-xs font-medium text-slate-500">{p.brand}</p>
              <p className="mt-1 font-semibold text-slate-900 leading-snug">{p.title}</p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {formatMoney(p.price, p.currency)}
              </p>
              {p.subtitle ? (
                <p className="mt-1 text-xs text-slate-600">{p.subtitle}</p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
