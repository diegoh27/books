import type { JSX } from "react";
import Link from "next/link";
import { Suspense } from "react";
import Searchbar from "./Searchbar";

export default function Navbar(): JSX.Element {
  return (
    <div className="navbar bg-slate-900 text-slate-100 shadow-sm">
      {/* START */}
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle text-slate-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h7"
              />
            </svg>
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content mt-3 w-52 rounded-box bg-slate-900 text-slate-100 shadow border border-slate-700"
          >
            <li>
              <Link className="hover:bg-slate-800" href="/">
                Homepage
              </Link>
            </li>
            <li>
              <Link className="hover:bg-slate-800" href="/favoritos">
                Favoritos
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* CENTER */}
      <div className="navbar-center">
        <Link
          href="/"
          className="btn btn-ghost text-xl text-slate-100 hover:bg-slate-800"
        >
          BooksApp
        </Link>
      </div>

      {/* END */}
      <div className="navbar-end">
        {/* 🔑 FIX CLAVE: Suspense */}
        <Suspense fallback={null}>
          <Searchbar />
        </Suspense>
      </div>
    </div>
  );
}
