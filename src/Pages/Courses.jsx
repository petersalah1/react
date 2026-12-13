import { useState } from 'react';
import Card from '../Components/Card';
import Stat from '../Components/Stat';
import courses from '../data/courses';
import CoursesFilter from '../Components/CoursesFilter';

export default function Courses() {
  const [search, setSearch] = useState('');
  const [price, setPrice] = useState('all');
  const [specialOnly, setSpecialOnly] = useState(false);

  const SearchCourses = courses.filter((course) => {
    if (course.title.toLowerCase().includes(search.toLowerCase())) {
      return true;
    }
    return false;
  });
  const PriceCourses = SearchCourses.filter((course) => {
    if (price === 'free') {
      return course.price === 0;
    }
    if (price === 'paid') {
      return course.price > 0;
    }
    return true;
  });
  const SpecialCourses = PriceCourses.filter((course) => {
    if (specialOnly) {
      return course.isSpecial;
    }
    return true;
  });

  const resetFilters = () => {
    setSearch('');
    setPrice('all');
    setSpecialOnly(false);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <header className="relative isolate mb-8 overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-9 shadow-2xl shadow-slate-900/10 sm:px-10 sm:py-12">
        <div aria-hidden="true" className="absolute -right-20 -top-32 -z-10 size-96 rounded-full bg-blue-500/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-48 left-1/3 -z-10 size-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-sky-300" />
              Keep growing
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
              Learn something
              <span className="block text-blue-300">that moves you forward.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">Explore practical courses, build new skills, and keep track of your progress.</p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur sm:mb-1">
            <span aria-hidden="true" className="grid size-11 place-items-center rounded-xl bg-blue-400/15 text-lg font-black text-blue-200">
              {courses.length}
            </span>
            <span className="text-sm font-semibold leading-5 text-white">
              courses to
              <br />
              explore
            </span>
          </div>
        </div>
      </header>

      <Stat courses={SpecialCourses} />

      <CoursesFilter search={search} setSearch={setSearch} price={price} setPrice={setPrice} specialOnly={specialOnly} setSpecialOnly={setSpecialOnly} SpecialCourses={SpecialCourses} courses={courses} resetFilters={resetFilters} />

      <div className="mt-8">
        {SpecialCourses.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {SpecialCourses.map((course) => (
              <Card key={course.id} {...course} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div aria-hidden="true" className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-xl text-slate-500">
              ?
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-slate-900">No courses found</h2>
            <p className="mt-1 text-sm text-slate-500">Try another search or clear your filters.</p>
            <button type="button" onClick={resetFilters} className="mt-5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
