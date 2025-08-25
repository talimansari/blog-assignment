"use client";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

export const dynamic = "force-static";
export default function Home() {
  const { user, login, logout } = useContext(AuthContext);
  const handleLogin = () => {
    login("User logged");
  };
  const handleLogout = () => {
    logout();
  };
  return (
    <main className="flex min-h-screen items-center justify-center">
      <section className="text-center p-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Welcome to home page. ====== {user}
        </h1>
        <button onClick={handleLogin} className="border p-1">
          Login
        </button>
        <button onClick={handleLogout} className="border p-1">
          Logout
        </button>
      </section>
    </main>
  );
}
