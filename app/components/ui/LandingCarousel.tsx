"use client";

import { useEffect, useMemo, useState } from "react";
import CardCarousel from "./CardCarousel";
import type { BookCard } from "../../../src/lib/types";
import { searchBooksPaged } from "../../../src/lib/openLibrary";

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

type Props = {
  query?: string;
  max?: number;
};

export default function LandingCarrousel({
  query = "best sellers",
  max = 9,
}: Props) {
  const [books, setBooks] = useState<BookCard[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { results } = await searchBooksPaged(query, 1, max);
      if (!cancelled) {
        setBooks(results.slice(0, max));
        setActive(0);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [query, max]);

  const slides = useMemo(() => chunk(books, 3), [books]);

  return (
    <>
      <div className="w-full overflow-hidden">
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((group, idx) => (
            <div key={idx} className="min-w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-6 py-6">
                {group.map((b) => (
                  <CardCarousel
                    key={b.workId}
                    title={b.title}
                    author={b.authors?.length ? b.authors.join(", ") : "—"}
                    coverUrl={b.coverUrl}
                    href={`/libros/${b.workId}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 py-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={`h-2 w-2 rounded-full ${
              active === idx ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </>
  );
}