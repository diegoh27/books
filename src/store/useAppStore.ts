import { create } from "zustand";
import { persist, createJSONStorage, type StateStorage } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import type { BookCard } from "../lib/types";
import { searchBooksPaged } from "../lib/openLibrary";

type SearchSlice = {
  q: string;
  setQuery: (q: string) => void;

  results: BookCard[];
  loading: boolean;
  error?: string;

  page: number;
  pageSize: number;
  numFound: number;

  search: (opts?: { page?: number }) => Promise<void>;
  goToPage: (page: number) => Promise<void>;
  nextPage: () => Promise<void>;
  prevPage: () => Promise<void>;
  clearSearch: () => void;
};

type FavoritesSlice = {
  favoritesById: Record<string, BookCard>;
  toggleFavorite: (book: BookCard) => void;
  removeFavorite: (workId: string) => void;
  isFavorite: (workId: string) => boolean;
  favoritesList: () => BookCard[];
};

type Store = SearchSlice & FavoritesSlice;

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const storage = createJSONStorage(() =>
  typeof window !== "undefined" ? window.localStorage : noopStorage
);

export const useAppStore = create<Store>()(
  persist(
    (set, get) => ({
      favoritesById: {},

      toggleFavorite: (book) =>
        set((state) => {
          const next = { ...state.favoritesById };
          if (next[book.workId]) delete next[book.workId];
          else next[book.workId] = book;
          return { favoritesById: next };
        }),

      removeFavorite: (workId) =>
        set((state) => {
          const next = { ...state.favoritesById };
          delete next[workId];
          return { favoritesById: next };
        }),

      isFavorite: (workId) => Boolean(get().favoritesById[workId]),

      favoritesList: () => Object.values(get().favoritesById),

      q: "",
      setQuery: (q) => set({ q, error: undefined }),

      results: [],
      loading: false,
      error: undefined,

      page: 1,
      pageSize: 10, 
      numFound: 0,

      search: async (opts) => {
        const trimmed = get().q.trim();
        const targetPage = opts?.page ?? get().page;

        if (!trimmed) {
          set({
            results: [],
            loading: false,
            error: undefined,
            page: 1,
            numFound: 0,
          });
          return;
        }

        set({ loading: true, error: undefined });

        try {
          const { results, numFound, page } = await searchBooksPaged(
            trimmed,
            targetPage,
            get().pageSize
          );

          set({
            results,
            numFound,
            page,
            loading: false,
            error: undefined,
          });
        } catch (e: unknown) {
          const msg = e instanceof Error ? e.message : "Error";
          set({ results: [], numFound: 0, loading: false, error: msg });
        }
      },

      goToPage: async (page) => {
        const totalPages = Math.max(1, Math.ceil(get().numFound / get().pageSize));
        const safe = Math.min(Math.max(1, page), totalPages);
        set({ page: safe });
        await get().search({ page: safe });
      },

      nextPage: async () => {
        const totalPages = Math.max(1, Math.ceil(get().numFound / get().pageSize));
        const next = Math.min(get().page + 1, totalPages);
        if (next === get().page) return;
        set({ page: next });
        await get().search({ page: next });
      },

      prevPage: async () => {
        const prev = Math.max(1, get().page - 1);
        if (prev === get().page) return;
        set({ page: prev });
        await get().search({ page: prev });
      },

      clearSearch: () =>
        set({
          q: "",
          results: [],
          loading: false,
          error: undefined,
          page: 1,
          numFound: 0,
        }),
    }),
    {
      name: "books-store",
      storage,
      partialize: (s) => ({
        q: s.q,
        pageSize: s.pageSize,
        favoritesById: s.favoritesById,
      }),
    }
  )
);

export const useSearchStore = () =>
  useAppStore(
    useShallow((s) => ({
      q: s.q,
      setQuery: s.setQuery,
      results: s.results,
      loading: s.loading,
      error: s.error,
      page: s.page,
      pageSize: s.pageSize,
      numFound: s.numFound,
      search: s.search,
      goToPage: s.goToPage,
      nextPage: s.nextPage,
      prevPage: s.prevPage,
      clearSearch: s.clearSearch,
    }))
  );

export const useFavoritesStore = () =>
  useAppStore(
    useShallow((s) => ({
      favoritesById: s.favoritesById,
      toggleFavorite: s.toggleFavorite,
      removeFavorite: s.removeFavorite,
      isFavorite: s.isFavorite,
      favoritesList: s.favoritesList,
    }))
  );