import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/95 text-white shadow-lg shadow-slate-950/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row sm:gap-6 sm:py-4">
        <h1 className="flex items-center gap-3 text-xl font-extrabold tracking-tight text-white">
          <span className="grid size-10 place-items-center rounded-xl bg-blue-500 text-sm font-black text-white shadow-lg shadow-blue-500/25">C</span>
          Courses
        </h1>
        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm font-medium text-slate-300">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-4 py-2 transition-colors ${
                isActive
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 transition-colors ${
                isActive
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/About"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 transition-colors ${
                isActive
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
