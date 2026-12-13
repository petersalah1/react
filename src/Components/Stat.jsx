
export default function Stat({courses}) {  
  const totalCourses = courses.length;
  const freeCourses = courses.filter((course) => course.price === 0).length;
  const paidCourses = courses.filter((course) => course.price > 0).length;
  const specialCourses = courses.filter((course) => course.isSpecial).length;
  const stats = [
    { label: 'Total courses', value: totalCourses, accent: 'bg-blue-500' },
    { label: 'Free courses', value: freeCourses, accent: 'bg-emerald-500' },
    { label: 'Paid courses', value: paidCourses, accent: 'bg-violet-500' },
    { label: 'Special courses', value: specialCourses, accent: 'bg-amber-500' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-slate-900/5 sm:p-5"
        >
          <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${stat.accent}`} />
          <p className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            {stat.value}
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-500 sm:text-sm">{stat.label}</p>
        </article>
      ))}
    </div>
  );
}
