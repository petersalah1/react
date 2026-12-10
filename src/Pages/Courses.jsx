  import courses from '../data/courses';
  import Card from '../Components/Card';
  import { useState } from 'react';
  import State from '../Components/State';
  export default function Courses() {
    const [search, setSearch] = useState('');
    const [priceFilter, setPriceFilter] = useState('all');
    const [specialOnly, setSpecialOnly] = useState(false);
    const searchFilter = courses.filter((course) => {
      if (course.title.toLowerCase().includes(search.toLowerCase())) {
        return true;
      }
    });
    const priceFiltered = searchFilter.filter((course) => {
      if (course.price === 0 && priceFilter === 'free') {
        return true;
      }
      if (course.price !== 0 && priceFilter === 'paid') {
        return true;
      }
      if (priceFilter === 'all') {
        return true;
      }
    });

    const specialOnlyFilter = priceFiltered.filter((course) => {
      if (!specialOnly) return true;
      return course.isSpecial;
    }); 

    return (
      <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 py-9 shadow-xl shadow-blue-950/10 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-200">Learning library</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Explore courses</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">Find a course to build your skills and keep learning.</p>
          </div>
        </div>

        <State courses={specialOnlyFilter} />

        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-end sm:p-5">
          <div className="flex-1">
            <label htmlFor="search" className="mb-2 block text-sm font-semibold text-slate-700">
              Search courses
            </label>
            <input
            value={search}
              type="text"
              onChange={(e) => setSearch(e.target.value)}
              id="search"
              placeholder="Search by course title..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>
          <div className="sm:w-52">
            <label htmlFor="course-price" className="mb-2 block text-sm font-semibold text-slate-700">
              Course price
            </label>
            <select
              id="course-price"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100">
              <option value="all">All prices</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>
          </div>
          <label htmlFor="special" className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold capitalize text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 sm:mb-0">
            <input id="special" type="checkbox" checked={specialOnly} onChange={(e) => setSpecialOnly(e.target.checked)} className="h-4 w-4 accent-blue-600" />
            Special only
          </label>
          <button disabled={search === "" && priceFilter === "all" && specialOnly ===  false} className="min-h-12 w-full disabled:cursor-not-allowed disabled:opacity-50 shrink-0 rounded-xl cursor-pointer px-6 text-sm font-bold text-white shadow-sm transition bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 active:scale-[0.98] sm:w-auto" type='button' onClick={() => {
            setSearch("");
            setSpecialOnly(false);
            setPriceFilter("all")
          }}>Reset</button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialOnlyFilter.map((course) => (
            <Card key={course.id} {...course} />
          ))}
        </div>
      </section>
    );
  }
