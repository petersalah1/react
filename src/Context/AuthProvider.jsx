import { useState } from 'react';
import AuthContext from './AuthContext';

export default function AuthProvider({ children }) {
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = JSON.parse(localStorage.getItem('userData'));
    return savedUser ? savedUser : null;
  });

  function login(user) {
    setLoggedUser(user);
    localStorage.setItem('userData', JSON.stringify(user));
  }
  function logout() {
    localStorage.removeItem('userData');
    setLoggedUser(null);
  }

  return <AuthContext.Provider value={{ loggedUser, login, logout }}>{children}</AuthContext.Provider>;
}
