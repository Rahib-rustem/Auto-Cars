import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brandStats } from "@/data/mock-cars";
import { formatNumber } from "@/lib/utils";

const brandLogos: Record<string, string> = {
  BMW: "🔵",
  "Mercedes-Benz": "⭐",
  Toyota: "🔴",
  Hyundai: "🔷",
  Audi: "⚪",
  Kia: "🔲",
};

export function BrandGrid() {
  return (
    <section className="py-12 bg-white dark:bg-gray-900" aria-labelledby="brands-heading">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 id="brands-heading" className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Markaya görə axtar
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Ən populyar avtomobil markaları
            </p>
          </div>
          <Link
            href="/brands"
            className="hidden md:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Bütün markalar
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {brandStats.map(({ brand, count }) => (
            <Link
              key={brand}
              href={`/cars?brand=${encodeURIComponent(brand)}`}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4 text-center transition-all hover:border-blue-200 hover:bg-blue-50 hover:shadow-sm dark:border-gray-800 dark:bg-gray-800/50 dark:hover:border-blue-800 dark:hover:bg-blue-900/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm text-2xl dark:bg-gray-900 group-hover:shadow-md transition-shadow">
                {brandLogos[brand] ?? "🚗"}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 transition-colors">
                  {brand}
                </p>
                <p className="text-xs text-gray-400">{formatNumber(count)} elan</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
