import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/85 text-slate-900 shadow-sm shadow-slate-900/5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-4 sm:px-8 lg:px-10">
        <NavLink to='/' className="flex items-center gap-3" aria-label="Courses home">
          <span className="grid size-11 place-items-center rounded-2xl bg-blue-600 text-lg font-black text-white shadow-lg shadow-blue-600/25">
            C
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Courses<span className="text-blue-600">.</span>
          </span>
        </NavLink>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full items-center justify-center gap-1 rounded-full border border-slate-200/80 bg-slate-50 p-1 text-sm font-semibold text-slate-600 sm:order-none sm:w-auto"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 transition-colors ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "hover:bg-white hover:text-blue-700"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 transition-colors ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "hover:bg-white hover:text-blue-700"
              }`
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 transition-colors ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "hover:bg-white hover:text-blue-700"
              }`
            }
          >
            About
          </NavLink>
        </nav>

          <Link
            to="/courses"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-700/25"
          >
            Get started
            <span aria-hidden="true">→</span>
          </Link>
      </div>
    </header>
  );
}
