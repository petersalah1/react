import { Link } from 'react-router-dom';

const highlights = [
  {
    number: '01',
    title: 'Learn by doing',
    description: 'Build practical skills through focused courses made for real projects.',
    accent: 'bg-blue-100 text-blue-700',
  },
  {
    number: '02',
    title: 'Find your path',
    description: 'Explore frontend, backend, and general topics in one place.',
    accent: 'bg-violet-100 text-violet-700',
  },
  {
    number: '03',
    title: 'Track your progress',
    description: 'Keep your completed and in-progress learning easy to see.',
    accent: 'bg-emerald-100 text-emerald-700',
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div aria-hidden="true" className="absolute -right-36 -top-40 -z-10 size-[34rem] rounded-full bg-blue-500/20 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-48 left-1/4 -z-10 size-[30rem] rounded-full bg-indigo-500/15 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
              <span aria-hidden="true" className="size-2 rounded-full bg-sky-300 shadow-[0_0_14px_2px_rgba(125,211,252,0.6)]" />
              Your next skill starts here
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl">
              Learn with purpose.
              <span className="mt-2 block text-blue-300">Build what&apos;s next.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Explore practical courses, grow your skills, and make steady progress—one step at a time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300/40"
              >
                Explore courses
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                About the platform
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm font-medium text-slate-400">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="text-emerald-300">✓</span>
                Learn at your own pace
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="text-emerald-300">✓</span>
                Skills for real projects
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-200">Learning space</p>
                  <h2 className="mt-1.5 text-lg font-extrabold text-white">A little progress adds up.</h2>
                </div>
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-blue-400/15 text-xl text-blue-200">✦</span>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-400/15 text-sm font-black text-blue-200">FE</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">Frontend development</p>
                    <p className="mt-1 text-xs text-slate-400">Create engaging web experiences</p>
                  </div>
                  <span aria-hidden="true" className="text-slate-500">↗</span>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-400/15 text-sm font-black text-violet-200">BE</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">Backend development</p>
                    <p className="mt-1 text-xs text-slate-400">Build reliable systems and APIs</p>
                  </div>
                  <span aria-hidden="true" className="text-slate-500">↗</span>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-sm font-black text-emerald-200">+</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">And much more</p>
                    <p className="mt-1 text-xs text-slate-400">Explore the full course library</p>
                  </div>
                  <span aria-hidden="true" className="text-slate-500">↗</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-blue-500/10 p-4">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-400/15 text-blue-200">↗</span>
                <p className="text-sm leading-6 text-blue-100">
                  <span className="font-bold text-white">Keep your momentum.</span> Pick a topic and get started today.
                </p>
              </div>
            </div>
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 -z-10 size-24 rounded-3xl border border-blue-300/20 bg-blue-400/10" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">A better way to grow</span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Small steps. Real progress.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Make learning part of your routine with a clear, approachable place to explore new skills.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map((highlight) => (
            <article key={highlight.number} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/10 sm:p-7">
              <span className={`grid size-11 place-items-center rounded-2xl text-sm font-black ${highlight.accent}`}>
                {highlight.number}
              </span>
              <h3 className="mt-5 text-lg font-extrabold text-slate-950">{highlight.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{highlight.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-blue-600 px-6 py-10 sm:px-10 sm:py-12">
          <div aria-hidden="true" className="absolute -right-16 -top-28 -z-10 size-72 rounded-full bg-white/15 blur-3xl" />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">Ready to find your next course?</h2>
              <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">Browse the library and choose what you want to learn next.</p>
            </div>
            <Link to="/courses" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">
              Browse courses
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
