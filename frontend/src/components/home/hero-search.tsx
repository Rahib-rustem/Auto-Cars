"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAR_BRANDS, AZ_CITIES, FUEL_TYPES } from "@/config";
import { cn } from "@/lib/utils";

export function HeroSearch() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [city, setCity] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [yearFrom, setYearFrom] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (brand) params.set("brand", brand);
    if (city) params.set("city", city);
    if (priceFrom) params.set("priceFrom", priceFrom);
    if (priceTo) params.set("priceTo", priceTo);
    if (yearFrom) params.set("yearFrom", yearFrom);
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSearch} aria-label="Avtomobil axtarışı">
        <div className="rounded-2xl bg-white shadow-xl border border-gray-100 dark:bg-gray-900 dark:border-gray-800 overflow-hidden">
          {/* Main Search Bar */}
          <div className="flex items-center gap-3 p-3 sm:p-4">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-gray-50 dark:bg-gray-800 px-4 h-12">
              <Search className="h-4 w-4 text-gray-400 shrink-0" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Marka, model axtar... (BMW, Mercedes...)"
                className="flex-1 bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 outline-none"
                aria-label="Avtomobil axtar"
              />
            </div>
            <Button type="submit" size="lg" className="shrink-0 h-12 px-6">
              Axtar
            </Button>
          </div>

          {/* Quick Filters Row */}
          <div className="grid grid-cols-2 gap-0 border-t border-gray-100 dark:border-gray-800 divide-x divide-gray-100 dark:divide-gray-800">
            <div className="relative">
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full appearance-none bg-transparent px-4 py-3 text-sm text-gray-700 dark:text-gray-300 outline-none cursor-pointer"
                aria-label="Marka seç"
              >
                <option value="">Bütün markalar</option>
                {CAR_BRANDS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <div className="relative">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full appearance-none bg-transparent px-4 py-3 text-sm text-gray-700 dark:text-gray-300 outline-none cursor-pointer"
                aria-label="Şəhər seç"
              >
                <option value="">Bütün şəhərlər</option>
                {AZ_CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Advanced Filters Toggle */}
          <div className="border-t border-gray-100 dark:border-gray-800">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex w-full items-center justify-center gap-2 py-3 text-xs font-medium text-gray-500 hover:text-blue-600 transition-colors"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Ətraflı axtarış
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showAdvanced && "rotate-180")} />
            </button>

            {showAdvanced && (
              <div className="px-4 pb-4 grid grid-cols-3 gap-3 border-t border-gray-50 dark:border-gray-800 pt-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Qiymətdən (AZN)</label>
                  <input
                    type="number"
                    value={priceFrom}
                    onChange={(e) => setPriceFrom(e.target.value)}
                    placeholder="Min"
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Qiymətə (AZN)</label>
                  <input
                    type="number"
                    value={priceTo}
                    onChange={(e) => setPriceTo(e.target.value)}
                    placeholder="Max"
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">İldən</label>
                  <input
                    type="number"
                    value={yearFrom}
                    onChange={(e) => setYearFrom(e.target.value)}
                    placeholder="2015"
                    min="1990"
                    max={new Date().getFullYear()}
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Tags */}
        <div className="mt-3 flex flex-wrap gap-2 justify-center">
          {["BMW 5 Series", "Mercedes E-Class", "Toyota Camry", "Elektrik", "Bakı"].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSearch(tag);
                router.push(`/cars?search=${encodeURIComponent(tag)}`);
              }}
              className="rounded-full bg-white/20 border border-white/30 px-3 py-1 text-xs text-white/90 backdrop-blur-sm hover:bg-white/30 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
