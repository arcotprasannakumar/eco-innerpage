import { useMemo, useState } from "react";
import { clamp, formatMoney } from "../utils/format";

function Stars({ value = 0 }) {
  const filled = clamp(Math.round(value), 0, 5);
  return (
    <div className="flex items-center gap-1" aria-label={`${filled} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${i < filled ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.954a1 1 0 00.95.69h4.156c.969 0 1.371 1.24.588 1.81l-3.362 2.443a1 1 0 00-.364 1.118l1.286 3.954c.3.921-.755 1.688-1.54 1.118l-3.362-2.443a1 1 0 00-1.175 0l-3.362 2.443c-.784.57-1.838-.197-1.539-1.118l1.286-3.954a1 1 0 00-.364-1.118L2.07 9.381c-.783-.57-.38-1.81.588-1.81h4.156a1 1 0 00.951-.69l1.286-3.954z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductInfo({ product }) {
  const [qty, setQty] = useState(1);
  const priceLabel = useMemo(
    () => formatMoney(product?.price, product?.currency),
    [product?.price, product?.currency]
  );

  if (!product) return null;

  return (
    <section className="rounded-2xl bg-white/85 shadow-sm ring-1 ring-slate-200 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            {product.brand}
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-semibold leading-tight text-slate-900">
            {product.title}
          </h1>
          {product.subtitle ? (
            <p className="mt-2 text-sm text-slate-600">{product.subtitle}</p>
          ) : null}
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ring-1 ${
            product.stockStatus === "in_stock"
              ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
              : "bg-slate-50 text-slate-600 ring-slate-200"
          }`}
        >
          {product.stockStatus === "in_stock" ? "In stock" : "Out of stock"}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Stars value={product.rating} />
        <p className="text-sm text-slate-600">
          {product.rating?.toFixed?.(1) ?? product.rating} ({product.ratingCount} reviews)
        </p>
      </div>

      <div className="mt-6 flex items-end justify-between gap-6">
        <div>
          <p className="text-sm text-slate-500">Price</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">{priceLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="h-10 w-10 rounded-xl bg-slate-100 text-slate-900 ring-1 ring-slate-200 hover:bg-slate-200"
            onClick={() => setQty((q) => clamp(q - 1, 1, 99))}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <input
            value={qty}
            onChange={(e) => setQty(clamp(Number(e.target.value || 1), 1, 99))}
            inputMode="numeric"
            className="h-10 w-14 rounded-xl bg-white text-center text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Quantity"
          />
          <button
            type="button"
            className="h-10 w-10 rounded-xl bg-slate-100 text-slate-900 ring-1 ring-slate-200 hover:bg-slate-200"
            onClick={() => setQty((q) => clamp(q + 1, 1, 99))}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Add to Cart
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          Buy Now
        </button>
      </div>

      {product.description ? (
        <p className="mt-6 text-sm leading-6 text-slate-600">{product.description}</p>
      ) : null}

      <div className="mt-6 rounded-2xl bg-slate-50 ring-1 ring-slate-200 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600">Subtotal</span>
          <span className="font-medium text-slate-900">
            {formatMoney((product.price ?? 0) * qty, product.currency)}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Taxes and shipping calculated at checkout.
        </p>
      </div>
    </section>
  );
}
