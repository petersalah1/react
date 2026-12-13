import { Link, useParams } from "react-router-dom"
import courses from "../data/courses";

export default function CourseDetails() {
  const {id} = useParams();
  const course = courses.find((item) => item.id === Number(id));

  const pre = courses.findIndex((item) => item.id === Number(id));

  const prevCourse = courses[pre - 1];
  const nextCourse = courses[pre + 1];
  



    if (!course) {
      return (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="rounded-4xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <div aria-hidden="true" className="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-100 text-2xl">
              ?
            </div>
            <h1 className="mt-5 text-2xl font-black text-slate-900">Course not found</h1>
            <p className="mt-2 text-sm text-slate-500">This course does not exist or may have been removed.</p>
            <Link
              to="/courses"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Back to courses
            </Link>
          </div>
        </section>
      );
    }

  const {title, category, isCompleted, isSpecial, price} = course;

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <Link
        to="/courses"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-700"
      >
        <span aria-hidden="true" className="text-lg">←</span>
        Back to courses
      </Link>

      <article className="mt-5 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5">
        <div className="relative overflow-hidden bg-slate-950 px-6 py-10 sm:px-10 sm:py-14">
          <div aria-hidden="true" className="absolute -right-24 -top-28 size-80 rounded-full bg-blue-500/25 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-bold text-blue-100">
                {category}
              </span>
              {isSpecial && (
                <span className="rounded-full bg-amber-400 px-3 py-1.5 text-xs font-black text-slate-950">
                  Special course
                </span>
              )}
            </div>
            <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_18rem]">
          <div className="p-6 sm:p-10">
            <h2 className="text-xl font-black text-slate-900">Course overview</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Learn {title} step by step with practical concepts designed to build your skills and confidence.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Category</p>
                <p className="mt-2 font-extrabold text-slate-900">{category}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Progress</p>
                <p className={`mt-2 font-extrabold ${isCompleted ? "text-emerald-700" : "text-slate-700"}`}>
                  {isCompleted ? "Completed" : "In progress"}
                </p>
              </div>
            </div>
          </div>

          <aside className="border-t border-slate-200 bg-slate-50 p-6 sm:p-8 lg:border-l lg:border-t-0">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Course price</p>
            <p className="mt-2 text-4xl font-black text-slate-950">
              {price === 0 ? "Free" : `$${price}`}
            </p>

            <button
              type="button"
              className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              {isCompleted ? "Review course" : "Start learning"}
            </button>

            <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-5 text-sm font-semibold text-slate-600">
              <span
                aria-hidden="true"
                className={`size-2.5 rounded-full ${isCompleted ? "bg-emerald-500" : "bg-blue-500"}`}
              />
              {isCompleted ? "You finished this course" : "Available to start"}
            </div>
          </aside>
          <nav className="col-span-full grid gap-3 border-t border-slate-200 bg-white p-5 sm:grid-cols-2 sm:p-7" aria-label="Course navigation">
            {prevCourse ? (
              <Link to={`/courses/${prevCourse.id}`} className="group flex items-center gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/60">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg text-slate-600 transition group-hover:bg-white group-hover:text-blue-700">←</span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Previous course</span>
                  <span className="mt-1 block truncate text-sm font-extrabold text-slate-800 group-hover:text-blue-700">{prevCourse.title}</span>
                </span>
              </Link>
            ) : (
              <p className="flex items-center rounded-2xl border border-dashed border-slate-200 p-4 text-sm font-medium text-slate-400">You are viewing the first course.</p>
            )}
            {nextCourse ? (
              <Link to={`/courses/${nextCourse.id}`} className="group flex items-center justify-end gap-3 rounded-2xl border border-slate-200 p-4 text-right transition hover:border-blue-200 hover:bg-blue-50/60">
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Next course</span>
                  <span className="mt-1 block truncate text-sm font-extrabold text-slate-800 group-hover:text-blue-700">{nextCourse.title}</span>
                </span>
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg text-slate-600 transition group-hover:bg-white group-hover:text-blue-700">→</span>
              </Link>
            ) : (
              <p className="flex items-center justify-end rounded-2xl border border-dashed border-slate-200 p-4 text-right text-sm font-medium text-slate-400">You are viewing the last course.</p>
            )}
          </nav>
        </div>
      </article>
    </section>
  )
}
