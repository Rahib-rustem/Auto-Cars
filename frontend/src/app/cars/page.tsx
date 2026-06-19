import type { Metadata } from "next";
import { Suspense } from "react";
import { CarsListing } from "@/components/cars/cars-listing";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Elanlar",
  description: `Azərbaycanda yeni və işlənmiş avtomobillər. ${siteConfig.name}-da ən geniş avtomobil bazarı.`,
  alternates: { canonical: "/cars" },
};

export default function CarsPage() {
  return (
    <>
      <div className="border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Avtomobil Elanları</h1>
          <p className="mt-1 text-sm text-gray-500">
            Azərbaycanda yeni və işlənmiş avtomobillər
          </p>
        </div>
      </div>
      <Suspense fallback={
        <div className="container mx-auto px-4 py-20 text-center text-gray-400">
          Yüklənir...
        </div>
      }>
        <CarsListing />
      </Suspense>
    </>
  );
}
