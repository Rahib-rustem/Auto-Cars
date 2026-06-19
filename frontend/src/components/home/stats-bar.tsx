import { Car, Users, MapPin, TrendingUp } from "lucide-react";
import { formatNumber } from "@/lib/utils";
import { platformStats } from "@/data/mock-cars";

const stats = [
  { icon: Car, label: "Aktiv Elan", value: platformStats.totalListings },
  { icon: Users, label: "Satıcı", value: platformStats.activeSellers },
  { icon: MapPin, label: "Şəhər", value: platformStats.citiesCovered },
  { icon: TrendingUp, label: "Günlük Ziyarətçi", value: platformStats.dailyVisitors },
];

export function StatsBar() {
  return (
    <section className="py-8 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800" aria-label="Platforma statistikası">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col items-center text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 mb-2">
                <Icon className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatNumber(value)}+
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
