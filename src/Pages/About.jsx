export default function About() {
  return (
    <div className="mx-auto flex min-h-[68vh] max-w-7xl items-center px-4 py-12 sm:py-16">
      <div className="relative w-full overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white px-6 py-16 text-center shadow-xl shadow-slate-900/5 sm:px-12 sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-blue-600">Learn with purpose</p>
          <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">About Page</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            A home for practical courses and the people who never stop learning.
          </p>
          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-linear-to-r from-blue-600 to-indigo-500" />
        </div>
      </div>
    </div>
  )
}
