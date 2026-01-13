import axios from "axios";
import type { BookCard, BookDetail } from "./types";

const isServer = typeof window === "undefined";

const apiServer = axios.create({
  baseURL: "https://openlibrary.org",
  timeout: 10_000,
  headers: { Accept: "application/json" },
});

const apiClient = axios.create({
  baseURL: "/api/openlibrary",
  timeout: 10_000,
  headers: { Accept: "application/json" },
});

function coverFromId(coverId?: number, size: "S" | "M" | "L" = "M") {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : undefined;
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.response) return `HTTP ${error.response.status}`;
    if (error.request) return "Network error";
    return error.message || "Axios error";
  }
  if (error instanceof Error) return error.message;
  return "Unknown error";
}

async function getJson(path: string) {
  if (isServer) {
    const { data } = await apiServer.get(path, { headers: { "Cache-Control": "no-store" } });
    return data;
  }

  const clean = path.replace(/^\//, "");
  const { data } = await apiClient.get("", { params: { path: clean } });
  return data;
}

export type SearchResponse = {
  results: BookCard[];
  numFound: number;
  page: number;
  pageSize: number;
};

export async function searchBooksPaged(
  q: string,
  page = 1,
  pageSize = 10
): Promise<SearchResponse> {
  const query = q.trim();
  if (!query) return { results: [], numFound: 0, page: 1, pageSize };

  try {
    const path =
      `/search.json?q=${encodeURIComponent(query)}` +
      `&page=${encodeURIComponent(String(page))}` +
      `&limit=${encodeURIComponent(String(pageSize))}` +
      `&fields=${encodeURIComponent("key,title,author_name,author,cover_i")}`;

    const data = await getJson(path);

    const docs = Array.isArray(data?.docs) ? data.docs : [];
    const numFound = typeof data?.numFound === "number" ? data.numFound : 0;

    const results = docs
      .map((d: any): BookCard | null => {
        const key: string | undefined = d?.key; 
        const workId = key?.split("/").pop();
        if (!workId) return null;

        const authors =
          Array.isArray(d?.author_name) ? d.author_name : Array.isArray(d?.author) ? d.author : [];

        return {
          workId,
          title: d?.title ?? "Untitled",
          authors,
          coverUrl: coverFromId(d?.cover_i),
        };
      })
      .filter(Boolean) as BookCard[];

    return { results, numFound, page, pageSize };
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

type WorkResponse = {
  title?: string;
  description?: string | { value?: string };
  first_publish_date?: string;
  covers?: number[];
  authors?: Array<{ author?: { key?: string } }>; 
};

type AuthorResponse = { name?: string };

async function fetchAuthorName(authorKey?: string): Promise<string | null> {
  const id = authorKey?.split("/").pop();
  if (!id) return null;
  try {
    const a = (await getJson(`/authors/${encodeURIComponent(id)}.json`)) as AuthorResponse;
    return a?.name ?? null;
  } catch {
    return null;
  }
}

export async function getWork(workId: string): Promise<BookDetail> {
  const id = workId.trim();
  if (!id) throw new Error("Missing workId");

  try {
    const w = (await getJson(`/works/${encodeURIComponent(id)}.json`)) as WorkResponse;

    const covers = Array.isArray(w?.covers) ? w.covers : [];

    const description =
      typeof w?.description === "string"
        ? w.description
        : (w?.description?.value as string | undefined);

    const authorKeys =
      Array.isArray(w?.authors) && w.authors.length
        ? w.authors.map((a) => a?.author?.key).filter(Boolean)
        : [];

    const authorNames = authorKeys.length
      ? (await Promise.all(authorKeys.map(fetchAuthorName))).filter(Boolean)
      : [];

    return {
      workId: id,
      title: w?.title ?? "Untitled",
      authors: authorNames as string[],
      description,
      firstPublishDate: w?.first_publish_date,
      coverUrl: coverFromId(covers?.[0]),
    };
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}