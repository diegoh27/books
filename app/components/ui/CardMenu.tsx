import type { JSX } from "react";
import Link from "next/link";

type Props = {
  title: string;
  authors: string;
  coverUrl?: string;
  href: string;
};

export default function CardMenu({
  title,
  authors,
  coverUrl,
  href,
}: Props): JSX.Element {
  return (
    <Link
      href={href}
      className="
        block w-[180px] h-[320px]
        rounded-2xl border border-white/10
        bg-white/5 p-3
        hover:bg-white/10 transition
        flex flex-col
      "
    >
      <div className="h-[220px] w-full overflow-hidden rounded-xl bg-white/10">
        <img
          src={coverUrl || "/placeholder.png"}
          alt={title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="mt-3 flex flex-col flex-1 justify-between">
        <div className="text-sm font-semibold text-white line-clamp-2">
          {title}
        </div>
        <div className="text-xs text-white/60 mt-1 line-clamp-1">
          {authors}
        </div>
      </div>
    </Link>
  );
}