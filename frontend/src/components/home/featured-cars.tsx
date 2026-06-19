import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CarCard } from "@/components/cars/car-card";
import { getFeaturedCars } from "@/lib/api";

export async function FeaturedCars() {
  const cars = await getFeaturedCars();

  return (
    <section className="py-12" aria-labelledby="featured-heading">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 id="featured-heading" className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Tövsiyə Olunan Elanlar
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Ən yaxşı qiymət-keyfiyyət nisbəti ilə seçilmiş avtomobillər
            </p>
          </div>
          <Link
            href="/cars?sort=featured"
            className="hidden md:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Hamısı
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="mt-6 flex justify-center md:hidden">
          <Link
            href="/cars"
            className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Bütün elanları gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
