export default function Home() {
  return (
    <div className="mx-auto flex min-h-[68vh] max-w-7xl items-center px-4 py-12 sm:py-16">
      <div className="relative w-full overflow-hidden rounded-[2rem] border border-blue-900/20 bg-linear-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 py-16 text-center shadow-2xl shadow-blue-950/15 sm:px-12 sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-indigo-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-blue-200">Your next skill starts here</p>
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl">Home Page</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-blue-100/75 sm:text-lg">
            A clearer path to learning, growing, and building your next big idea.
          </p>
          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-linear-to-r from-cyan-300 to-blue-400" />
        </div>
      </div>
    </div>
  )
}
