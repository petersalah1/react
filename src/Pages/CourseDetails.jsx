import { Link, useParams } from "react-router-dom"
import courses from "../data/courses";

export default function CourseDetails() {
  const {id} = useParams();
  const course = courses.find((item) => item.id === Number(id));
  const courseIndex = courses.findIndex((item) => item.id === Number(id));
  const prevCourse = courses[courseIndex - 1];
  const nextCourse = courses[courseIndex + 1];
  // console.log(prevCourse, nextCourse);
  
  
  
  if (!course) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-5xl items-center justify-center px-4 py-12 sm:px-6">
        <section className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white px-6 py-12 text-center shadow-xl shadow-slate-900/5 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="relative">
            <p className="bg-linear-to-r from-blue-600 to-indigo-500 bg-clip-text text-7xl font-black tracking-tight text-transparent sm:text-8xl">404</p>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Course Not Found</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500 sm:text-base">
              This course may have been moved or does not exist.
            </p>
            <Link
              to="/courses"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-700 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
            >
              Browse Courses
            </Link>
          </div>
        </section>
      </div>
    )
  }
  const { title, category, price, isCompleted, isSpecial } = course;
  
  
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5">
        <div className="absolute inset-x-0 top-0 h-2 bg-linear-to-r from-blue-600 via-indigo-500 to-cyan-400" />
        <div className="relative overflow-hidden bg-linear-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 py-10 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-blue-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 size-64 rounded-full bg-indigo-400/10 blur-3xl" />
          <div className="relative">
            <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">{category}</p>
            <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">{title}</h2>
          </div>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-10">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Price</p>
            <p className="inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">{price}</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Course status</p>
            <p className={`inline-flex rounded-full px-3 py-1.5 text-lg font-bold ${isCompleted ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{isCompleted ? "Completed" : "In Progress"}</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 sm:col-span-2">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Course type</p>
            <p className={`inline-flex rounded-full px-3 py-1.5 text-lg font-bold ${isSpecial ? "border border-violet-100 bg-violet-50 text-violet-700" : "bg-slate-100 text-slate-600"}`}>{isSpecial ? "Special" : "Not Special"}</p>
          </div>
        </div>
        <nav className="grid gap-3 border-t border-slate-100 bg-slate-50/70 p-5 sm:grid-cols-2 sm:p-6">
          {prevCourse ? (
            <Link className="group flex min-h-20 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100" to={`/courses/${prevCourse.id}`}>
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-xl text-slate-500 transition group-hover:bg-blue-50 group-hover:text-blue-700">←</span>
              <span className="min-w-0">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400 transition group-hover:text-blue-600">Previous course</span>
                <span className="line-clamp-1 block text-sm font-bold text-slate-800">{prevCourse.title}</span>
              </span>
            </Link>
          ) : (
            <div className="flex min-h-20 flex-col justify-center rounded-2xl border border-dashed border-slate-200 px-5 py-4">
              <span className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Previous course</span>
              <span className="text-sm font-medium text-slate-400">No previous course</span>
            </div>
          )}
          {nextCourse ? (
            <Link className="group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 sm:text-right" to={`/courses/${nextCourse.id}`}>
              <span className="min-w-0">
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400 transition group-hover:text-blue-600">Next course</span>
                <span className="line-clamp-1 block text-sm font-bold text-slate-800">{nextCourse.title}</span>
              </span>
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-xl text-slate-500 transition group-hover:bg-blue-50 group-hover:text-blue-700">→</span>
            </Link>
          ) : (
            <div className="flex min-h-20 flex-col items-start justify-center rounded-2xl border border-dashed border-slate-200 px-5 py-4 sm:items-end">
              <span className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Next course</span>
              <span className="text-sm font-medium text-slate-400">No next course</span>
            </div>
          )}
        </nav>
      </section>
    </div>
  )
}
