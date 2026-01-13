"use client";

import Link from "next/link";
import { useMemo, type JSX } from "react";
import { useFavoritesStore } from "@/src/store/useAppStore";

export default function FavoritosPage(): JSX.Element {
  const { favoritesById, removeFavorite } = useFavoritesStore();

  const list = useMemo(() => Object.values(favoritesById), [favoritesById]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Favoritos</h1>
      <p className="opacity-70 mt-2">Libros marcados como favoritos</p>

      {list.length === 0 ? (
        <div className="mt-6 p-4 rounded bg-base-200">
          <p>No tienes favoritos todavía.</p>
        </div>
      ) : null}

      <ul className="mt-6 space-y-3">
        {list.map((b) => (
          <li key={b.workId} className="flex items-center justify-between gap-3 rounded-lg p-2 bg-base-100">
            <Link href={`/libros/${b.workId}`} className="flex items-center gap-3 min-w-0 flex-1">
              {b.coverUrl ? (
                <img src={b.coverUrl} alt={b.title} className="h-14 w-10 rounded object-cover" />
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

            <button className="btn btn-sm btn-outline" onClick={() => removeFavorite(b.workId)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
