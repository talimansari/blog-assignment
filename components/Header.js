"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <nav className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <Link href="/">My Blog</Link>
        </h1>
        <ul className="flex gap-6">
          <li>
            <Link href="/" className="hover:underline">Home</Link>
          </li>
          <li>
            <Link href="/posts" className="hover:underline">Posts</Link>
          </li>
          <li>
            <Link href="/users" className="hover:underline">Users</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
