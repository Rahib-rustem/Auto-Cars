"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { X, RotateCcw } from "lucide-react";
import {
  CAR_BRANDS,
  AZ_CITIES,
  FUEL_TYPES,
  TRANSMISSION_TYPES,
  SORT_OPTIONS,
} from "@/config";
import { Button } from "@/components/ui/button";
import { getYearsRange } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
}

function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <div className="border-b border-gray-100 dark:border-gray-800 pb-5">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">{title}</h3>
      {children}
    </div>
  );
}

interface Props {
  onClose?: () => void;
  className?: string;
}

export function FiltersSidebar({ onClose, className }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const get = (key: string) => searchParams.get(key) ?? "";

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      params.set("page", "1");
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const resetAll = () => {
    router.push(pathname, { scroll: false });
  };

  const years = getYearsRange(1990);
  const hasFilters = [...searchParams.keys()].some(
    (k) => !["page", "limit", "sortBy"].includes(k)
  );

  const dealOptions = [
    { value: "good", label: "🟢 Əla Qiymət" },
    { value: "normal", label: "🟡 Normal" },
    { value: "overpriced", label: "🔴 Bahalı" },
  ];

  return (
    <aside className={cn("w-full space-y-5", className)} aria-label="Filtrlar">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900 dark:text-gray-100">Filtrlar</h2>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <button
              onClick={resetAll}
              className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sıfırla
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors dark:hover:bg-gray-800">
              <X className="h-4 w-4 text-gray-500" />
            </button>
          )}
        </div>
      </div>

      <FilterSection title="Marka">
        <select
          value={get("brand")}
          onChange={(e) => updateParam("brand", e.target.value)}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          aria-label="Marka seç"
        >
          <option value="">Bütün markalar</option>
          {CAR_BRANDS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Qiymət (AZN)">
        <div className="flex gap-2">
          <input
            type="number"
            value={get("priceFrom")}
            onChange={(e) => updateParam("priceFrom", e.target.value)}
            placeholder="Min"
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />
          <input
            type="number"
            value={get("priceTo")}
            onChange={(e) => updateParam("priceTo", e.target.value)}
            placeholder="Max"
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </FilterSection>

      <FilterSection title="İl">
        <div className="flex gap-2">
          <select
            value={get("yearFrom")}
            onChange={(e) => updateParam("yearFrom", e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            aria-label="İldən"
          >
            <option value="">İldən</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          <select
            value={get("yearTo")}
            onChange={(e) => updateParam("yearTo", e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            aria-label="İlə"
          >
            <option value="">İlə</option>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </FilterSection>

      <FilterSection title="Yanacaq növü">
        <div className="space-y-2">
          {FUEL_TYPES.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={get("fuelType") === value}
                onChange={(e) => updateParam("fuelType", e.target.checked ? value : "")}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 accent-blue-600"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900">{label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Sürətlər qutusu">
        <div className="space-y-2">
          {TRANSMISSION_TYPES.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={get("transmission") === value}
                onChange={(e) => updateParam("transmission", e.target.checked ? value : "")}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 accent-blue-600"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Şəhər">
        <select
          value={get("city")}
          onChange={(e) => updateParam("city", e.target.value)}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          aria-label="Şəhər seç"
        >
          <option value="">Bütün şəhərlər</option>
          {AZ_CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Qiymət analizi (AI)">
        <div className="space-y-2">
          {dealOptions.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={get("dealScore") === value}
                onChange={(e) => updateParam("dealScore", e.target.checked ? value : "")}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 accent-blue-600"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
            </label>
          ))}
        </div>
      </FilterSection>
    </aside>
  );
}
