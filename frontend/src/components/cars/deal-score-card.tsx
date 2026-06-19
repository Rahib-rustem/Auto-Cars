import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import { Car } from "@/types";
import { formatPrice } from "@/lib/utils";

interface Props {
  price: number;
  marketPrice?: number;
  dealScore?: Car["dealScore"];
}

export function DealScoreCard({ price, marketPrice, dealScore }: Props) {
  if (!marketPrice || !dealScore) return null;

  const diff = marketPrice - price;
  const diffPercent = Math.round((Math.abs(diff) / marketPrice) * 100);

  const config = {
    good: {
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
      border: "border-emerald-200 dark:border-emerald-800",
      icon: TrendingDown,
      iconColor: "text-emerald-600",
      label: "Əla Qiymət",
      emoji: "🟢",
      description: `Bazar qiymətindən ${formatPrice(diff)} aşağıdır (${diffPercent}% endirim)`,
    },
    overpriced: {
      bg: "bg-red-50 dark:bg-red-900/20",
      border: "border-red-200 dark:border-red-800",
      icon: TrendingUp,
      iconColor: "text-red-600",
      label: "Bahalı",
      emoji: "🔴",
      description: `Bazar qiymətindən ${formatPrice(Math.abs(diff))} yuxarıdır (${diffPercent}% artıq)`,
    },
    normal: {
      bg: "bg-amber-50 dark:bg-amber-900/20",
      border: "border-amber-200 dark:border-amber-800",
      icon: Minus,
      iconColor: "text-amber-600",
      label: "Normal Qiymət",
      emoji: "🟡",
      description: "Bazar qiyməti ilə uyğundur",
    },
  };

  const { bg, border, icon: Icon, iconColor, label, emoji, description } = config[dealScore];

  return (
    <div className={`rounded-2xl border p-4 ${bg} ${border}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Icon className={`h-5 w-5 ${iconColor}`} />
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {emoji} {label}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-gray-500 dark:text-gray-400">Bazar qiyməti</p>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 line-through">
            {formatPrice(marketPrice)}
          </p>
        </div>
      </div>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        ⓘ AI analizi — eyni marka, model və il üzrə ortalama bazar qiymətinə əsaslanır
      </p>
    </div>
  );
}
