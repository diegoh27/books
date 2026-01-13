import type { JSX } from "react";
import Link from "next/link";
export type CardCarouselProps = {
  title: string;
  author: string;
  coverUrl?: string;
  href: string;
};

export default function CardCarousel({
  title,
  author,
  coverUrl,
  href,
}: CardCarouselProps): JSX.Element {
  return (
    <Link href={href} target="_blank" rel="noreferrer" className="group block">
      <div
        className="
          card bg-base-100 shadow-md
          border border-slate-200/60 dark:border-slate-700/60
          transition hover:shadow-lg
          w-full h-[190px]
        "
      >
        <div className="card-body p-4 h-full">
          <div className="flex items-start gap-4 h-full">
            <div className="relative w-28 shrink-0">
              <img
                src={coverUrl || "/placeholder.png"}
                alt={`Portada de ${title}`}
                className="
                  h-40 w-28 rounded-md object-cover shadow-sm
                  ring-1 ring-slate-200/60 dark:ring-slate-700/60
                  group-hover:scale-[1.02] transition
                "
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-1 rounded-l-md bg-black/10" />
            </div>

            <div className="min-w-0 flex flex-col h-full">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-2">
                {title}
              </h3>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-300 line-clamp-1">
                {author}
              </p>

              <div className="mt-auto pt-3">
                <span className="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 group-hover:underline">
                  Ver detalles →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
