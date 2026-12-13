import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-7xl items-center justify-center px-5 py-16 sm:px-8 lg:px-10">
      <div className="w-full max-w-xl rounded-[2rem] border border-slate-200/80 bg-white px-6 py-12 text-center shadow-xl shadow-slate-900/5 sm:px-12 sm:py-16">
        <span className="mx-auto grid size-16 place-items-center rounded-3xl bg-blue-50 text-2xl font-black text-blue-700">404</span>
        <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-blue-700">Page not found</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Looks like you took a wrong turn.</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
          The page you are looking for is not here. Head back home or explore the course library.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
            Go home
          </Link>
          <Link to="/courses" className="inline-flex rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">
            Browse courses
          </Link>
        </div>
      </div>
    </section>
  );
}
