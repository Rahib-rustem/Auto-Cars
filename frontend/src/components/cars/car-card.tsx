"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, MapPin, Eye, Fuel, Gauge, Calendar, Zap } from "lucide-react";
import { Car } from "@/types";
import { formatPrice, formatMileage, timeAgo } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/stores/auth.store";
import { cn } from "@/lib/utils";

interface CarCardProps {
  car: Car;
  layout?: "grid" | "list";
}

function DealBadge({ score }: { score: Car["dealScore"] }) {
  if (!score) return null;
  const config = {
    good: { variant: "deal" as const, label: "Əla Qiymət", icon: "🟢" },
    normal: { variant: "normal" as const, label: "Normal", icon: "🟡" },
    overpriced: { variant: "overpriced" as const, label: "Bahalı", icon: "🔴" },
  };
  const { variant, label, icon } = config[score];
  return (
    <Badge variant={variant}>
      {icon} {label}
    </Badge>
  );
}

export function CarCard({ car, layout = "grid" }: CarCardProps) {
  const { user, toggleFavorite } = useAuthStore();
  const isFavorited = user?.favorites?.includes(car.id) ?? false;
  const primaryImage = car.images.find((img) => img.isPrimary) ?? car.images[0];

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(car.id);
  };

  if (layout === "list") {
    return (
      <Link href={`/cars/${car.slug}`}>
        <article className="group flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md hover:border-blue-100 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-900">
          <div className="relative h-32 w-48 shrink-0 overflow-hidden rounded-xl">
            {primaryImage && (
              <Image
                src={primaryImage.url}
                alt={primaryImage.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="192px"
              />
            )}
            {car.isPremium && (
              <Badge variant="premium" className="absolute top-2 left-2 text-[10px]">
                ⭐ Premium
              </Badge>
            )}
          </div>
          <div className="flex flex-1 flex-col justify-between min-w-0">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {car.title}
                </h3>
                <button onClick={handleFavorite} className="shrink-0 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <Heart className={cn("h-4 w-4", isFavorited ? "fill-red-500 text-red-500" : "text-gray-400")} />
                </button>
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <DealBadge score={car.dealScore} />
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{car.year}</span>
                <span className="flex items-center gap-1"><Gauge className="h-3 w-3" />{formatMileage(car.mileage)}</span>
                <span className="flex items-center gap-1"><Fuel className="h-3 w-3" />{car.fuelType}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{car.city}</span>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xl font-bold text-blue-600">{formatPrice(car.price)}</p>
                {car.marketPrice && car.dealScore === "good" && (
                  <p className="text-xs text-gray-400 line-through">{formatPrice(car.marketPrice)}</p>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Eye className="h-3 w-3" />
                {car.views.toLocaleString()}
              </div>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/cars/${car.slug}`}>
      <article className="group flex flex-col rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 hover:border-blue-100 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-900">
        <div className="relative h-52 w-full overflow-hidden">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="h-full w-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-4xl">🚗</span>
            </div>
          )}
          <div className="absolute top-3 left-3 flex gap-1.5">
            {car.isPremium && (
              <Badge variant="premium" className="text-[10px]">⭐ Premium</Badge>
            )}
            {car.isFeatured && !car.isPremium && (
              <Badge variant="default" className="text-[10px]">Tövsiyə</Badge>
            )}
          </div>
          <button
            onClick={handleFavorite}
            aria-label={isFavorited ? "Seçiləndən çıxar" : "Seçilənlərə əlavə et"}
            className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:scale-110 dark:bg-gray-900/90"
          >
            <Heart className={cn("h-4 w-4", isFavorited ? "fill-red-500 text-red-500" : "text-gray-500")} />
          </button>
          {car.images.length > 1 && (
            <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
              📷 {car.images.length}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
              {car.title}
            </h3>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            <DealBadge score={car.dealScore} />
            {car.seller.isDealer && (
              <Badge variant="secondary" className="text-[10px]">🏢 Salon</Badge>
            )}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs text-gray-500">
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3 shrink-0" />{car.year}</span>
            <span className="flex items-center gap-1"><Gauge className="h-3 w-3 shrink-0" />{formatMileage(car.mileage)}</span>
            <span className="flex items-center gap-1"><Fuel className="h-3 w-3 shrink-0" />{car.fuelType}</span>
            <span className="flex items-center gap-1"><Zap className="h-3 w-3 shrink-0" />{car.transmission}</span>
          </div>

          <div className="mt-auto pt-3 border-t border-gray-50 dark:border-gray-800 flex items-end justify-between">
            <div>
              <p className="text-xl font-bold text-blue-600">{formatPrice(car.price)}</p>
              {car.marketPrice && car.dealScore === "good" && (
                <p className="text-xs text-gray-400">
                  Bazar: <span className="line-through">{formatPrice(car.marketPrice)}</span>
                </p>
              )}
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-xs text-gray-400">
                <MapPin className="h-3 w-3" />
                <span>{car.city}</span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{timeAgo(car.createdAt)}</p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
