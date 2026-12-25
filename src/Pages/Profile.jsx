import useAuth from "../hooks/useAuth";

export default function Profile() {
  const {loggedUser} = useAuth();
  return (
      <section className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 border-t-4 border-t-blue-600 bg-white px-8 py-10 shadow-lg sm:px-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome Back {loggedUser.firstName}</h1>

          <p className="mt-3 text-sm text-slate-500">You Logged In Page..</p>
        </div>
      </section>
  );
}
