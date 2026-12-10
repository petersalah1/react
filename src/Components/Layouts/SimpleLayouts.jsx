import { Outlet } from "react-router-dom";
import Header from "../Header";

export default function SimpleLayouts() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
