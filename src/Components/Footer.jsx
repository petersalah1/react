export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} <span className="font-semibold text-white">Courses</span>. All rights reserved.</p>
      </div>
    </footer>
  );
}
