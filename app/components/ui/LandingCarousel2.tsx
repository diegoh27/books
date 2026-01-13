"use client";

import type { JSX } from "react";
import { useEffect, useState } from "react";
import CardMenu from "./CardMenu";
import type { BookCard } from "../../../src/lib/types";
import { searchBooksPaged } from "../../../src/lib/openLibrary";

type Props = {
  query: string;
  max?: number;
};

export default function LandingCarousel2({
  query,
  max = 10,
}: Props): JSX.Element {
  const [books, setBooks] = useState<BookCard[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      try {
        const { results } = await searchBooksPaged(query, 1, max);
        if (!cancelled) setBooks(results.slice(0, max));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [query, max]);

  return (
    <div className="px-6 py-6 bg-[#0b1220]">
      {loading && <div className="text-sm text-white/60 mb-3">Cargando…</div>}

      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-10 w-max justify-start md:justify-center md:mx-auto">
          {books.map((b) => (
            <div key={b.workId} className="shrink-0">
              <CardMenu
                title={b.title}
                authors={b.authors?.length ? b.authors.join(", ") : "—"}
                coverUrl={b.coverUrl}
                href={`/libros/${b.workId}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}