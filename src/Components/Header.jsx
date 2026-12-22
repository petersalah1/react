import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 text-slate-900 shadow-sm shadow-slate-900/5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-3 sm:flex-nowrap sm:px-8 sm:py-3.5 lg:px-10">
        <NavLink
          to="/"
          className="flex items-center gap-3"
          aria-label="Courses home"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 text-lg font-black text-white shadow-lg shadow-blue-600/25">
            C
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Courses<span className="text-blue-600">.</span>
          </span>
        </NavLink>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full items-center justify-center gap-1 rounded-2xl border border-slate-200/80 bg-slate-50 p-1 text-sm font-semibold text-slate-600 sm:order-none sm:w-auto sm:rounded-full"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 transition-colors ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "hover:bg-white/80 hover:text-blue-700"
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
                  : "hover:bg-white/80 hover:text-blue-700"
              }`
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 transition-colors ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "hover:bg-white/80 hover:text-blue-700"
              }`
            }
          >
            Users
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 transition-colors ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "hover:bg-white/80 hover:text-blue-700"
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `rounded-full px-5 py-2.5 transition-colors ${
                isActive
                  ? "bg-white text-blue-700 shadow-sm"
                  : "hover:bg-white/80 hover:text-blue-700"
              }`
            }
          >
            Login
          </NavLink>
        </nav>

        <Link
          to="/courses"
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-700/25 sm:px-5 sm:py-3"
        >
          Get started
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  );
}
