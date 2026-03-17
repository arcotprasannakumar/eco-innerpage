function StarRow({ value = 0 }) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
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

export default function Reviews({ reviews = [] }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
      <div className="rounded-2xl bg-white/85 shadow-sm ring-1 ring-slate-200 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Customer Reviews</h2>
            <p className="mt-1 text-sm text-slate-600">Real feedback from buyers.</p>
          </div>
          <p className="text-sm text-slate-600">
            {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
          </p>
        </div>

        {reviews.length ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.slice(0, 6).map((r) => (
              <article
                key={r.id}
                className="rounded-2xl bg-slate-50 ring-1 ring-slate-200 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{r.name}</p>
                    {r.title ? (
                      <p className="mt-1 text-sm text-slate-700">{r.title}</p>
                    ) : null}
                  </div>
                  <StarRow value={r.rating} />
                </div>
                {r.body ? (
                  <p className="mt-3 text-sm leading-6 text-slate-600">{r.body}</p>
                ) : null}
                {r.date ? (
                  <p className="mt-4 text-xs text-slate-500">{r.date}</p>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl bg-slate-50 ring-1 ring-slate-200 p-5">
            <p className="text-sm text-slate-600">No reviews yet. Be the first to review this product.</p>
          </div>
        )}
      </div>
    </section>
  );
}
