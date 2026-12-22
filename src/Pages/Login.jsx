import { useState } from 'react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userLogged, setUserLogged] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem('userData'));
    return savedUser ? savedUser : null;
  });
  console.log(userLogged);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (username.trim() === '' || password.trim() === '') {
      setError('Username & Password Cant Be Empty');
    }

    setIsLoading(true);
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed To Login');
        return res.json();
      })
      .then((data) => {
        const user = {
          id: data.id,
          firstName: data.firstName,
        };
        setUserLogged(user);
        localStorage.setItem('userData', JSON.stringify(user));
      })
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }

  function logOut() {
    localStorage.removeItem('userData');
    // reset states
    setUsername('');
    setPassword('');
    setError('');
    setIsLoading(false);
    setUserLogged(null);
  }

  if (userLogged) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 border-t-4 border-t-blue-600 bg-white px-8 py-10 shadow-lg sm:px-10">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">👋</div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome Back {userLogged.firstName}</h1>

          <p className="mt-3 text-sm text-slate-500">You Logged In Page..</p>

          <button onClick={logOut} className="mt-8 w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">
            Logout
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border border-slate-200 border-t-4 border-t-blue-600 bg-white px-8 py-9 shadow-lg sm:px-9">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome Back</h1>
          <p className="mt-2 text-sm text-slate-500">Enter Your Details To Log In To Your Account.</p>
        </header>

        <div className="mb-5">
          <label htmlFor="username" className="mb-2 block text-sm font-semibold text-slate-800">
            Username
          </label>

          <input
            type="text"
            id="username"
            placeholder="Enter Your Username"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-800">
            Password
          </label>

          <input
            type="password"
            id="password"
            placeholder="Enter Your Password"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>}

        {isLoading && (
          <p className="mb-4 flex items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-600">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></span>
            Loadin To Fetch Data.....
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 px-4 py-3 font-bold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isLoading}>
          {isLoading ? 'loading...' : 'Login'}
        </button>
      </form>
    </section>
  );
}
