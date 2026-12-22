import { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [userLogged, setUserLogged] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem("userData"));
    return savedUser ? savedUser : null;
  });
    console.log(userLogged);  

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password Cant Be Empty");
    }

    setIsLoading(true);
    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed To Login");
        return res.json();
      })
      .then((data) => {
        const user = {
          id: data.id,
          firstName: data.firstName,
        };
        setUserLogged(user);
        localStorage.setItem("userData", JSON.stringify(user));
      })
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }

  if (userLogged) {
    return (
      <div>
        <div>
          <h1>Welcome Back {userLogged.firstName}</h1>
          <p>You Lgged In Page..</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">username</label>
        <input
          type="text"
          id="username"
          placeholder="username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <label htmlFor="password">password</label>

        <input
          type="password"
          id="password"
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p>{error}</p>}

        {isLoading && <p>Loadin To Fetch Data.....</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
