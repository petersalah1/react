import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-10">
      <section className="relative isolate overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-12 shadow-2xl shadow-slate-900/10 sm:px-10 sm:py-16">
        <div aria-hidden="true" className="absolute -right-20 -top-32 -z-10 size-96 rounded-full bg-blue-500/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-48 left-1/4 -z-10 size-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
            About Courses
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Learning should move you forward.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Courses is a simple space to explore useful topics, build practical skills, and keep track of what you have learned.
          </p>
        </div>
      </section>

      <section className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">Our approach</span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Make learning feel achievable.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-slate-600">
          <p>
            Getting started is often the hardest part. We bring courses together in one clear catalogue, so it is easier to find a topic that matches your goals.
          </p>
          <p>
            Whether you are exploring frontend development, backend systems, or the fundamentals, take it at your own pace and celebrate every step forward.
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 sm:p-7">
          <span aria-hidden="true" className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-xl text-blue-700">◎</span>
          <h3 className="mt-5 text-lg font-extrabold text-slate-950">Clear by design</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Find topics and course details without getting lost in the noise.</p>
        </article>
        <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 sm:p-7">
          <span aria-hidden="true" className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-xl text-emerald-700">↗</span>
          <h3 className="mt-5 text-lg font-extrabold text-slate-950">Practical topics</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Explore skills that connect to the things you want to create.</p>
        </article>
        <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/5 sm:p-7">
          <span aria-hidden="true" className="grid size-12 place-items-center rounded-2xl bg-violet-50 text-xl text-violet-700">✦</span>
          <h3 className="mt-5 text-lg font-extrabold text-slate-950">Your own pace</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Keep learning in a way that fits your schedule and goals.</p>
        </article>
      </section>

      <section className="mt-12 flex flex-col gap-5 rounded-3xl border border-blue-100 bg-blue-50/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-xl font-black text-slate-950">Your next step starts with a topic.</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Take a look through the courses and see what sparks your curiosity.</p>
        </div>
        <Link to="/courses" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
          Explore courses
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
