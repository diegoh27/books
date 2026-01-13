"use client";

import type { JSX } from "react";
import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { BookCard } from "../../src/lib/types";
import { useSearchStore } from "../../src/store/useAppStore";

function formatInt(n: number) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function LibrosClient({
  initialQuery,
  initialResults,
  initialPage,
  initialPageSize,
  initialNumFound,
}: {
  initialQuery: string;
  initialResults: BookCard[];
  initialPage: number;
  initialPageSize: number;
  initialNumFound: number;
}): JSX.Element {
  const router = useRouter();

  const { setQuery } = useSearchStore();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const hasQuery = initialQuery.trim().length > 0;

  const totalPages = useMemo(() => {
    if (!hasQuery) return 1;
    return Math.max(1, Math.ceil(initialNumFound / initialPageSize));
  }, [hasQuery, initialNumFound, initialPageSize]);

  const page = useMemo(() => {
    return Math.min(Math.max(1, initialPage), totalPages);
  }, [initialPage, totalPages]);

  const goToPage = (p: number) => {
    if (!hasQuery) return;

    const next = Math.min(Math.max(1, p), totalPages);
    const params = new URLSearchParams();
    params.set("q", initialQuery);
    params.set("page", String(next));
    router.push(`/libros?${params.toString()}`);
  };

  const prevDisabled = !hasQuery || page <= 1;
  const nextDisabled = !hasQuery || page >= totalPages;

  return (
    <main className="p-6">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-2xl font-bold">Libros</h1>
      </div>
      
      {hasQuery && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="opacity-70">
            {formatInt(initialNumFound)} resultados • Página {page} de {totalPages}
          </p>

          <div className="join">
            <button
              className="btn btn-sm join-item"
              onClick={() => goToPage(page - 1)}
              disabled={prevDisabled}
            >
              Anterior
            </button>
            <button
              className="btn btn-sm join-item"
              onClick={() => goToPage(page + 1)}
              disabled={nextDisabled}
            >
              Siguiente
            </button>
          </div>
        </div>
      )}

      {hasQuery && initialResults.length === 0 ? (
        <p className="mt-4">No hay resultados para “{initialQuery}”.</p>
      ) : null}

      <ul className="mt-6 space-y-3">
        {initialResults.map((b) => (
          <li key={b.workId}>
            <Link
              href={`/libros/${b.workId}`}
              className="flex items-center gap-3 rounded-lg p-2 hover:bg-base-200 transition"
            >
              {b.coverUrl ? (
                <img
                  src={b.coverUrl}
                  alt={b.title}
                  className="h-14 w-10 rounded object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="h-14 w-10 rounded bg-base-200" />
              )}

              <div className="min-w-0">
                <p className="truncate font-medium">{b.title}</p>
                {b.authors?.length ? (
                  <p className="truncate text-sm opacity-70">{b.authors.join(", ")}</p>
                ) : (
                  <p className="truncate text-sm opacity-70">Autor desconocido</p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}