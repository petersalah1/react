import { Link } from "react-router-dom";

export default function Card({ id, title, category, price, isCompleted, isSpecial }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/8 sm:p-7">
      <div className="relative mb-6 h-1 w-12 rounded-full bg-linear-to-r from-blue-600 to-indigo-500 transition-all duration-300 group-hover:w-20" />
      {isSpecial && <p className="absolute right-5 top-5 z-10 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-violet-700">Special</p>}
      <p className="mb-2 min-h-14 pr-14 text-lg font-bold leading-snug text-slate-900">{title}</p>
      <p className="mb-6 text-sm font-medium text-slate-500">{category}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
        <p className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">{price === 0 ? 'Free' : `Price: ${price}`}</p>
        {isCompleted ? <p className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">Completed</p> : <p className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">In Progress</p>}
        <Link className="ml-auto inline-flex min-h-10 items-center justify-center rounded-xl bg-slate-950 px-4 text-xs font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200" to={`/courses/${id}`}>Show Course <span aria-hidden="true" className="ml-2 text-sm">→</span></Link>
      </div>
    </div>
  );
}
