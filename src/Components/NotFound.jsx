import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="relative mx-auto flex min-h-[65vh] max-w-7xl items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="relative w-full max-w-xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-xl shadow-slate-900/5 sm:px-12 sm:py-16">
        <p className="bg-linear-to-r from-blue-600 to-indigo-500 bg-clip-text text-7xl font-black tracking-tight text-transparent sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          This Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500 sm:text-base">
          The page you are looking for may have moved or does not exist.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-700 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
