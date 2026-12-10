export default function State({courses}) {

  const  totalCourses = courses.length;
  const freeCourses = courses.filter((course) => {
    if (course.price === 0){
      return true;
    }
  }).length
  const paidCourses = courses.filter((course) => {
    if (course.price !== 0){
      return true;
    }
  }).length
  const specialCourses = courses.filter((course) => {
    if (course.isSpecial){
      return true;
    }
  }).length
  return (

        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <p className="rounded-2xl border border-slate-200/80 border-l-4 border-l-blue-500 bg-white p-5 text-sm font-semibold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">Total Courses</span><span className="text-2xl font-extrabold tracking-tight text-slate-900">{totalCourses}</span></p>
        <p className="rounded-2xl border border-slate-200/80 border-l-4 border-l-emerald-500 bg-white p-5 text-sm font-semibold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">Free Courses</span><span className="text-2xl font-extrabold tracking-tight text-slate-900">{freeCourses}</span></p>
        <p className="rounded-2xl border border-slate-200/80 border-l-4 border-l-violet-500 bg-white p-5 text-sm font-semibold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">Paid Courses</span><span className="text-2xl font-extrabold tracking-tight text-slate-900">{paidCourses}</span></p>
        <p className="rounded-2xl border border-slate-200/80 border-l-4 border-l-amber-500 bg-white p-5 text-sm font-semibold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">Special Courses</span><span className="text-2xl font-extrabold tracking-tight text-slate-900">{specialCourses}</span></p>
      </div>

  )
}
