"use client";

import type { JSX } from "react";
import React, { useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useSearchStore } from "../../../src/store/useAppStore";

export default function Searchbar(): JSX.Element {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { q, setQuery, search, clearSearch, loading } = useSearchStore();

  const urlQ = useMemo(() => (searchParams.get("q") ?? "").trim(), [searchParams]);

  const lastSubmittedRef = useRef<string>("");

  useEffect(() => {
    if (pathname !== "/libros") return;

    if (!urlQ) {
      clearSearch();
      lastSubmittedRef.current = "";
      return;
    }

    if (urlQ !== q) setQuery(urlQ);

    if (!loading) {
      const shouldSearch = lastSubmittedRef.current !== "__SEARCHING__";
      if (shouldSearch) {
        lastSubmittedRef.current = "__SEARCHING__";
        void search().finally(() => {
          lastSubmittedRef.current = urlQ;
        });
      }
    }

  }, [pathname, urlQ]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = q.trim();

    if (!trimmed) {
      lastSubmittedRef.current = "";
      router.push("/libros");
      if (pathname === "/libros") clearSearch();
      return;
    }

    if (trimmed === lastSubmittedRef.current) {
      if (pathname !== "/libros") {
        router.push(`/libros?q=${encodeURIComponent(trimmed)}`);
      }
      return;
    }

    lastSubmittedRef.current = trimmed;

    router.push(`/libros?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form onSubmit={onSubmit}>
      <label className="flex items-center gap-2">
        <button type="submit" className="btn btn-ghost" aria-label="Buscar">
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
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        <input
          type="text"
          placeholder="La culpa es de la vaca..."
          className="input input-md w-full"
          value={q}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
    </form>
  );
}