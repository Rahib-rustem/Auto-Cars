"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { CarCard } from "./car-card";
import { FiltersSidebar } from "./filters-sidebar";
import { Button } from "@/components/ui/button";
import { getCars } from "@/lib/api";
import { SORT_OPTIONS } from "@/config";
import { CarFilters } from "@/types";
import { cn } from "@/lib/utils";

function CarCardSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden animate-pulse dark:border-gray-800 dark:bg-gray-900">
      <div className="h-52 w-full bg-gray-200 dark:bg-gray-800" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-800 rounded" />
        <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-800 rounded" />
        <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded" />
      </div>
    </div>
  );
}

export function CarsListing() {
  const searchParams = useSearchParams();
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filters: CarFilters = {
    brand: searchParams.get("brand") || undefined,
    city: searchParams.get("city") || undefined,
    fuelType: (searchParams.get("fuelType") as CarFilters["fuelType"]) || undefined,
    transmission: (searchParams.get("transmission") as CarFilters["transmission"]) || undefined,
    priceFrom: searchParams.get("priceFrom") ? Number(searchParams.get("priceFrom")) : undefined,
    priceTo: searchParams.get("priceTo") ? Number(searchParams.get("priceTo")) : undefined,
    yearFrom: searchParams.get("yearFrom") ? Number(searchParams.get("yearFrom")) : undefined,
    yearTo: searchParams.get("yearTo") ? Number(searchParams.get("yearTo")) : undefined,
    dealScore: (searchParams.get("dealScore") as CarFilters["dealScore"]) || undefined,
    search: searchParams.get("search") || undefined,
    sortBy: (searchParams.get("sortBy") as CarFilters["sortBy"]) || "newest",
    page: Number(searchParams.get("page") ?? 1),
    limit: 20,
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["cars", filters],
    queryFn: () => getCars(filters),
  });

  const activeFilterCount = Object.entries(filters).filter(
    ([k, v]) => !["sortBy", "page", "limit"].includes(k) && v !== undefined
  ).length;

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex gap-6">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <FiltersSidebar />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="flex lg:hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filtrlar
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Results count */}
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {isLoading ? (
                  <span className="inline-block h-4 w-24 bg-gray-200 rounded animate-pulse" />
                ) : (
                  <><span className="font-semibold text-gray-900 dark:text-gray-100">{data?.total ?? 0}</span> elan tapıldı</>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Sort */}
              <select
                value={filters.sortBy}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams.toString());
                  params.set("sortBy", e.target.value);
                  window.history.replaceState(null, "", `?${params.toString()}`);
                  window.dispatchEvent(new Event("popstate"));
                }}
                className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm outline-none focus:border-blue-500 hidden sm:block"
                aria-label="Sıralama"
              >
                {SORT_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>

              {/* Layout Toggle */}
              <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <button
                  onClick={() => setLayout("grid")}
                  className={cn(
                    "p-2 transition-colors",
                    layout === "grid" ? "bg-blue-600 text-white" : "bg-white text-gray-400 hover:text-gray-600 dark:bg-gray-900"
                  )}
                  aria-label="Grid görünüşü"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setLayout("list")}
                  className={cn(
                    "p-2 transition-colors",
                    layout === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-400 hover:text-gray-600 dark:bg-gray-900"
                  )}
                  aria-label="List görünüşü"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Cars Grid */}
          {isLoading ? (
            <div className={cn(
              "grid gap-5",
              layout === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
            )}>
              {Array.from({ length: 6 }).map((_, i) => <CarCardSkeleton key={i} />)}
            </div>
          ) : isError ? (
            <div className="py-20 text-center">
              <p className="text-gray-500">Xəta baş verdi. Yenidən cəhd edin.</p>
              <Button onClick={() => window.location.reload()} className="mt-4" variant="outline">
                Yenilə
              </Button>
            </div>
          ) : data?.data.length === 0 ? (
            <div className="py-20 text-center rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">Nəticə tapılmadı</p>
              <p className="text-sm text-gray-500 mt-2">Filtrləri dəyişdirərək yenidən axtarın</p>
            </div>
          ) : (
            <div className={cn(
              "grid gap-5",
              layout === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
            )}>
              {data?.data.map((car) => (
                <CarCard key={car.id} car={car} layout={layout} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-900 overflow-y-auto p-5 shadow-xl">
            <FiltersSidebar onClose={() => setMobileFiltersOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
