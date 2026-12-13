export default function CoursesFilter({ SpecialCourses, courses, search, setSearch, price, setPrice, specialOnly, setSpecialOnly, resetFilters }) {
  // console.log(props);

  return (
    <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/5 sm:p-6">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900">Find your next course</h2>
          <p className="mt-1 text-sm text-slate-500">Search by title or narrow down the list.</p>
        </div>
        <p className="text-sm font-semibold text-slate-500" aria-live="polite">
          <span className="text-slate-900">{SpecialCourses.length}</span> of {courses.length} courses
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px_auto] md:items-end">
        <div>
          <label htmlFor="course-search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
            Search courses
          </label>
          <div className="relative">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-slate-400">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              id="course-search"
              value={search}
              placeholder="Try React, design, or APIs..."
              onChange={(event) => setSearch(event.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="course-price" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
            Price
          </label>
          <select
            id="course-price"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100">
            <option value="all">All prices</option>
            <option value="paid">Paid</option>
            <option value="free">Free</option>
          </select>
        </div>

        <div className="flex min-h-12 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 transition-colors has-[:checked]:border-blue-200 has-[:checked]:bg-blue-50/60">
          <label htmlFor="special-only" className="cursor-pointer text-sm font-semibold text-slate-700">
            Special courses
          </label>
          <input id="special-only" type="checkbox" checked={specialOnly} onChange={(event) => setSpecialOnly(event.target.checked)} className="size-4 cursor-pointer accent-blue-600" />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button type="button" onClick={resetFilters} className="rounded-lg px-3 py-2 text-sm font-bold text-blue-700 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100">
          Reset filters
        </button>
      </div>
    </div>
  );
}
