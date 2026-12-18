import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fooapi.com/api/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed Show To Users");
        }
        return res.json();
      })
      .then((data) => setUsers(data.data))
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <header className="relative isolate mb-8 overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-9 shadow-2xl shadow-slate-900/10 sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-32 -z-10 size-96 rounded-full bg-blue-500/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 left-1/3 -z-10 size-80 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-sky-300"
              />
              Community
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
              Meet the people
              <span className="block text-blue-300">growing with us.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Explore our active members, connect with fellow learners, and see
              who is part of the platform.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur sm:mb-1">
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-xl bg-blue-400/15 text-lg font-black text-blue-200"
            >
              {users.length}
            </span>
            <span className="text-sm font-semibold leading-5 text-white">
              total
              <br />
              users
            </span>
          </div>
        </div>
      </header>

      {isLoading && (
        <div className="rounded-3xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-sm shadow-slate-900/5">
          <div
            aria-hidden="true"
            className="mx-auto size-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"
          />
          <p className="mt-4 text-sm font-bold text-slate-700">
            users is loading...
          </p>
        </div>
      )}

      {!isLoading && !error && users.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div
            aria-hidden="true"
            className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-xl text-slate-500"
          >
            ?
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-slate-900">
            not find users
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            There are no users to display right now.
          </p>
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50/80 px-6 py-10 text-center">
          <div
            aria-hidden="true"
            className="mx-auto grid size-12 place-items-center rounded-2xl bg-rose-100 text-lg font-black text-rose-700"
          >
            !
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-rose-900">
            Something went wrong
          </h2>
          <p className="mt-1 text-sm font-medium text-rose-700">{error}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {users.map((user, index) => (
          <article
            key={user.id ?? index}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 sm:p-6"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-blue-500 via-indigo-500 to-sky-400 opacity-70 transition-opacity group-hover:opacity-100"
            />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || "User avatar"}
                    className="size-12 shrink-0 rounded-2xl border border-slate-200 object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-base font-black text-blue-700"
                  >
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                )}
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-extrabold leading-6 text-slate-900 transition-colors group-hover:text-blue-700">
                    {user.name}
                  </h2>
                  {user.username && (
                    <p className="truncate text-xs font-semibold text-slate-500">
                      @{user.username}
                    </p>
                  )}
                </div>
              </div>

              {user.role && (
                <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold capitalize text-blue-700">
                  {user.role}
                </span>
              )}
            </div>

            {(user.email || user.phone) && (
              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                {user.email && (
                  <p className="truncate">
                    <span className="font-semibold text-slate-800">
                      Email:{" "}
                    </span>
                    {user.email}
                  </p>
                )}
                {user.phone && (
                  <p className="truncate">
                    <span className="font-semibold text-slate-800">
                      Phone:{" "}
                    </span>
                    {user.phone}
                  </p>
                )}
              </div>
            )}

            <div className="mt-auto pt-5">
              <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-2 text-emerald-700">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-emerald-500"
                  />
                  Active member
                </span>
                {user.id !== undefined && (
                  <span className="rounded-lg bg-slate-50 px-2.5 py-1 font-bold text-slate-700">
                    ID #{user.id}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
