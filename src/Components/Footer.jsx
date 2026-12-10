export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/10 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} <span className="font-semibold text-white">Courses</span><span className="mx-2 text-slate-600">·</span>All rights reserved.</p>
      </div>
    </footer>
  );
}
