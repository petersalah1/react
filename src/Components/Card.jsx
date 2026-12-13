export default function Card({ title, category, price, isSpecial, isCompleted }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-400 opacity-70 transition-opacity group-hover:opacity-100"
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          {category}
        </span>
        {isSpecial && (
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
            Special
          </span>
        )}
      </div>

      <h2 className="mt-6 text-lg font-extrabold leading-7 text-slate-900 transition-colors group-hover:text-blue-700">
        {title}
      </h2>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5 mt-6">
        <span
          className={`inline-flex items-center gap-2 text-sm font-semibold ${
            isCompleted ? "text-emerald-700" : "text-slate-500"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${
              isCompleted ? "bg-emerald-500" : "bg-slate-300"
            }`}
          />
          {isCompleted ? "Completed" : "In progress"}
        </span>
        <span className="shrink-0 rounded-xl bg-slate-50 px-3 py-2 text-sm font-extrabold text-slate-900">
          {price === 0 ? "Free" : `$${price}`}
        </span>
      </div>
    </article>
  );
}
