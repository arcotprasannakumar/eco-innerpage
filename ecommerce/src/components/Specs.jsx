export default function Specs({ specs = [] }) {
  if (!specs?.length) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
      <div className="rounded-2xl bg-white/85 shadow-sm ring-1 ring-slate-200 p-6 sm:p-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Specifications</h2>
            <p className="mt-1 text-sm text-slate-600">Everything you need to know.</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
          {specs.map((spec, i) => (
            <div
              key={`${spec[0]}-${i}`}
              className="flex items-baseline justify-between gap-6 border-b border-slate-200/70 py-3"
            >
              <dt className="text-sm text-slate-600">{spec[0]}</dt>
              <dd className="text-sm font-medium text-slate-900">{spec[1]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
