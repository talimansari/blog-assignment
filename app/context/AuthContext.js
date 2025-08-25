"use client";
import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState("");
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuth(true);
    }
  }, []);

  const login = (data) => {
    if (data) {
      setIsAuth(true);
      setUser(data)
      localStorage.setItem("user", JSON.stringify(data));
    }
  };

  const logout = () => {
    setUser("");
    setIsAuth(false);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
