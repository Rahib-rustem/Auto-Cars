"use client";

import { Heart, Share2 } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { cn } from "@/lib/utils";

interface Props {
  carId: string;
  carTitle: string;
}

export function CarActions({ carId, carTitle }: Props) {
  const { user, toggleFavorite } = useAuthStore();
  const isFavorited = user?.favorites?.includes(carId) ?? false;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: carTitle, url: window.location.href });
    } else {
      navigator.clipboard?.writeText(window.location.href);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleShare}
        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 py-2.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        aria-label="Paylaş"
      >
        <Share2 className="h-4 w-4" />
        Paylaş
      </button>
      <button
        onClick={() => toggleFavorite(carId)}
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium transition-colors",
          isFavorited
            ? "border-red-200 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
        )}
        aria-label={isFavorited ? "Seçiləndən çıxar" : "Seçilənlərə əlavə et"}
      >
        <Heart className={cn("h-4 w-4", isFavorited && "fill-red-500 text-red-500")} />
        {isFavorited ? "Saxlanıb" : "Saxla"}
      </button>
    </div>
  );
}
