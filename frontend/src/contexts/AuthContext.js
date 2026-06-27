import React, { createContext, useContext, useState } from 'react';
import { loginUser, registerUser } from '../api';

const LS_TOKEN = 'parfumerie_token';
const LS_USER  = 'parfumerie_user';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_USER)) || null; } catch { return null; }
  });

  const isLoggedIn = !!user;
  const isAdmin    = user?.role === 'admin';

  const login = async (email, password) => {
    const data = await loginUser({ email, password });
    localStorage.setItem(LS_TOKEN, data.token);
    localStorage.setItem(LS_USER, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const register = async (full_name, email, password) => {
    const data = await registerUser({ full_name, email, password });
    localStorage.setItem(LS_TOKEN, data.token);
    localStorage.setItem(LS_USER, JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem(LS_TOKEN);
    localStorage.removeItem(LS_USER);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
