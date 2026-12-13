import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-slate-800 bg-slate-950 text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 size-96 rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-6 pt-14 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-white"
              aria-label="Courses home"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-blue-600 font-black shadow-lg shadow-blue-600/25">
                C
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                Courses<span className="text-blue-400">.</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Make room for a new skill. Find a course and keep moving forward.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-bold text-white">Explore</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  className="transition-colors hover:text-white"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-white"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Courses. All rights reserved.</p>
          <p>Keep learning, one step at a time.</p>
        </div>
      </div>
    </footer>
  );
}
