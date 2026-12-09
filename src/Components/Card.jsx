export default function Card({ title, category, price, isCompleted, isSpecial }) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5">
      <div className="mb-5 h-1 w-12 rounded-full bg-linear-to-r from-blue-600 to-indigo-500 transition-all duration-300 group-hover:w-20" />
      <p className="mb-2 min-h-14 text-lg font-bold leading-snug text-slate-900">{title}</p>
      <p className="mb-6 text-sm font-medium text-slate-500">{category}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        <p className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">{price === 0 ? "Free" : `Price: ${price}`}</p>
        <p className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">{isCompleted? "Completed" : " In Progress"}</p>
        {isSpecial && <p className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-700">Special</p>}
      </div>
    </div>
  );
}
