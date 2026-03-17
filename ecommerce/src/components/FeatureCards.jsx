export default function FeatureCards({ highlights = [] }) {
  if (!highlights?.length) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {highlights.slice(0, 6).map((h, idx) => (
          <div
            key={`${h.title}-${idx}`}
            className="relative overflow-hidden rounded-2xl bg-slate-900 p-6 text-white shadow-sm ring-1 ring-white/10"
          >
            <div className="absolute inset-0 opacity-70 bg-[radial-gradient(600px_circle_at_20%_0%,rgba(59,130,246,0.35),transparent_55%),radial-gradient(500px_circle_at_90%_110%,rgba(16,185,129,0.25),transparent_60%)]" />
            <div className="relative">
              <p className="text-xs font-medium tracking-wide text-white/70">Highlight</p>
              <h3 className="mt-2 text-lg font-semibold">{h.title}</h3>
              {h.body ? <p className="mt-2 text-sm text-white/75">{h.body}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
