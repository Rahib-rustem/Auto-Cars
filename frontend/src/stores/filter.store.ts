import { create } from "zustand";
import { CarFilters } from "@/types";

interface FilterStore {
  filters: CarFilters;
  setFilter: <K extends keyof CarFilters>(key: K, value: CarFilters[K]) => void;
  setFilters: (filters: Partial<CarFilters>) => void;
  resetFilters: () => void;
  activeFilterCount: () => number;
}

const defaultFilters: CarFilters = {
  sortBy: "newest",
  page: 1,
  limit: 20,
};

export const useFilterStore = create<FilterStore>((set, get) => ({
  filters: defaultFilters,

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value, page: 1 },
    })),

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters, page: 1 },
    })),

  resetFilters: () => set({ filters: defaultFilters }),

  activeFilterCount: () => {
    const { filters } = get();
    const exclude = new Set(["sortBy", "page", "limit"]);
    return Object.entries(filters).filter(
      ([key, val]) => !exclude.has(key) && val !== undefined && val !== ""
    ).length;
  },
}));
