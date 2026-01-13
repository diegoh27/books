"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type JSX } from "react";
import { useParams, useRouter } from "next/navigation";
import { getWork } from "@/src/lib/openLibrary";
import type { BookDetail } from "@/src/lib/types";
import type { BookCard } from "@/src/lib/types";
import { useFavoritesStore } from "@/src/store/useAppStore";

export default function LibroDetallePage(): JSX.Element {
  const router = useRouter();
  const params = useParams<{ libroId: string }>();
  const libroId = params?.libroId;

  const { isFavorite, toggleFavorite } = useFavoritesStore();

  const [book, setBook] = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;

    async function run() {
      if (!libroId) return;

      setLoading(true);
      setError(null);

      try {
        const data = await getWork(libroId);
        if (!alive) return;
        setBook(data);
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message ?? "Error");
        setBook(null);
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    run();
    return () => {
      alive = false;
    };
  }, [libroId]);

  const fav = libroId ? isFavorite(libroId) : false;

  const bookAsCard: BookCard | null = useMemo(() => {
    if (!book) return null;
    return {
      workId: book.workId,
      title: book.title,
      authors: book.authors ?? [],
      coverUrl: book.coverUrl,
    };
  }, [book]);

  const onBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/");
  };

  const onToggleFav = () => {
    if (!bookAsCard) return;
    toggleFavorite(bookAsCard);
  };

  return (
    <div className="px-6 py-8 bg-[#0b1220] text-slate-100">
      <div className="text-sm text-slate-400 mb-6">
        <Link href="/libros" className="hover:underline">
          Libros
        </Link>
        {book?.title ? (
          <>
            {" "}
            &gt; <span className="text-slate-300">{book.title}</span>
          </>
        ) : null}
      </div>

      <div className="flex items-center gap-3 mb-6">
        <button onClick={onBack} className="btn btn-sm">
          ← Volver
        </button>

        <button onClick={onToggleFav} className={`btn btn-sm ${fav ? "btn-primary" : "btn-outline"}`}>
          {fav ? "En favoritos" : "Agregar a favoritos"}
        </button>

        <Link href="/favoritos" className="btn btn-sm">
          Ver favoritos
        </Link>
      </div>

      {loading && <p className="text-slate-300">Cargando...</p>}
      {error && <p className="text-red-400">{error}</p>}

      {!loading && !error && book && (
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
          <div>
            {book.coverUrl ? (
              <img
                src={book.coverUrl.replace("-M.jpg", "-L.jpg")}
                alt={`Portada de ${book.title}`}
                className="rounded-xl shadow-lg w-full"
              />
            ) : (
              <div className="w-full aspect-[2/3] rounded-xl bg-slate-800 grid place-items-center text-slate-400">
                Sin portada
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold">{book.title}</h1>

            {book.authors?.length ? (
              <p className="text-slate-300 mt-2">
                <span className="text-slate-400">Autor(es): </span>
                {book.authors.join(", ")}
              </p>
            ) : (
              <p className="text-slate-400 mt-2">Autor(es) no disponibles</p>
            )}

            {book.firstPublishDate ? (
              <p className="text-slate-400 mt-1">
                Publicado: <span className="text-slate-300">{book.firstPublishDate}</span>
              </p>
            ) : null}

            <div className="mt-8">
              <h2 className="font-semibold mb-3">Descripción</h2>

              {book.description ? (
                <p className="text-slate-200 leading-relaxed whitespace-pre-line">{book.description}</p>
              ) : (
                <p className="text-slate-400">No hay descripción disponible.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}