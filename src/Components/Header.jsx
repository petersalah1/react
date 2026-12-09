import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-blue-950 text-white shadow-lg shadow-slate-900/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row">
        <h1 className="text-xl font-extrabold tracking-tight text-white">Courses</h1>
        <nav className="flex items-center gap-1 rounded-full bg-white/5 p-1 text-sm font-medium text-slate-300">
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
