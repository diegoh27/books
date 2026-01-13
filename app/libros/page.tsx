import { searchBooksPaged } from "../../src/lib/openLibrary";
import LibrosClient from "./LibrosClient";

export const dynamic = "force-dynamic";

export default async function LibrosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const sp = await searchParams;

  const q = (sp?.q ?? "").trim();
  const page = Math.max(1, Number(sp?.page ?? "1") || 1);

  const pageSize = 8;

  const initial = q ? await searchBooksPaged(q, page, pageSize) : null;

  return (
    <LibrosClient
      initialQuery={q}
      initialPage={page}
      initialPageSize={pageSize}
      initialNumFound={initial?.numFound ?? 0}
      initialResults={initial?.results ?? []}
    />
  );
}