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
            <Link href="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li>
            <Link href="/posts" className="hover:underline">
              Posts
            </Link>
          </li>
          <li>
            <Link href="/users" className="hover:underline">
              Users
            </Link>
          </li>
          <li>
            <Link href="/counter" className="hover:underline">
              Counter
            </Link>
          </li>
          <li>
            <Link href="/form" className="hover:underline">
              Form
            </Link>
          </li>
          <li>
            <Link href="/prop-page" className="hover:underline">
              Prop
            </Link>
          </li>
          <li>
            <Link href="/toggle" className="hover:underline">
              Toggle theme
            </Link>
          </li>
          <li>
            <Link href="/todo" className="hover:underline">
              Todo
            </Link>
          </li>
          <li>
            <Link href="/fetch-data" className="hover:underline">
              Fetch Data
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
