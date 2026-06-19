"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Car, Heart, Settings, LogOut, ShieldCheck, Star, PlusCircle } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockCars } from "@/data/mock-cars";

export function ProfileView() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const router = useRouter();

  if (!isAuthenticated || !user) {
    return (
      <div className="py-20 text-center">
        <div className="text-5xl mb-4">🔐</div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">Giriş tələb olunur</h2>
        <p className="text-gray-500 mb-6">Profilinizə baxmaq üçün daxil olun</p>
        <div className="flex gap-3 justify-center">
          <Link href="/login"><Button>Daxil ol</Button></Link>
          <Link href="/register"><Button variant="outline">Qeydiyyat</Button></Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const trustColor =
    user.trustScore >= 80 ? "text-emerald-600" : user.trustScore >= 60 ? "text-amber-600" : "text-red-500";
  const trustLabel =
    user.trustScore >= 80 ? "Yüksək" : user.trustScore >= 60 ? "Orta" : "Aşağı";

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-3xl font-bold text-blue-600">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{user.name}</h1>
              {user.verified && (
                <Badge variant="success" className="gap-0.5">
                  <ShieldCheck className="h-3 w-3" />
                  Təsdiqlənmiş
                </Badge>
              )}
              {user.isDealer && <Badge variant="default">Salon</Badge>}
            </div>
            <p className="text-gray-500 dark:text-gray-400 mt-0.5">{user.email}</p>
            <div className="mt-2 flex flex-wrap gap-4 text-sm">
              <span className={`font-semibold ${trustColor}`}>
                <Star className="h-3.5 w-3.5 inline mr-1" />
                Güvən xalı: {user.trustScore}/100 ({trustLabel})
              </span>
              <span className="text-gray-500">{user.totalListings} elan</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Settings className="h-4 w-4" />
              Redaktə
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5 text-red-500 hover:text-red-600 hover:bg-red-50">
              <LogOut className="h-4 w-4" />
              Çıxış
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Car, label: "Elanlar", value: user.totalListings, href: "/my-listings" },
          { icon: Heart, label: "Seçilənlər", value: user.favorites.length, href: "/favorites" },
          { icon: Star, label: "Güvən", value: `${user.trustScore}%`, href: "#" },
        ].map(({ icon: Icon, label, value, href }) => (
          <Link
            key={label}
            href={href}
            className="flex flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 text-center hover:border-blue-200 hover:shadow-sm transition-all dark:border-gray-800 dark:bg-gray-900"
          >
            <Icon className="h-5 w-5 text-blue-600" />
            <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </Link>
        ))}
      </div>

      {/* My Listings */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Elanlarım</h2>
          <Link href="/create-car">
            <Button size="sm" className="gap-1.5">
              <PlusCircle className="h-4 w-4" />
              Yeni elan
            </Button>
          </Link>
        </div>

        {mockCars.slice(0, 3).length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-gray-500 text-sm">Hələ elan yerləşdirməmisiniz</p>
          </div>
        ) : (
          <div className="space-y-3">
            {mockCars.slice(0, 3).map((car) => (
              <div key={car.id} className="flex items-center gap-3 rounded-xl border border-gray-100 dark:border-gray-800 p-3">
                <div className="relative h-16 w-24 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                  {car.images[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={car.images[0].url} alt={car.title} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-gray-100 text-sm truncate">{car.title}</p>
                  <p className="text-blue-600 font-semibold text-sm">
                    {new Intl.NumberFormat("az-AZ").format(car.price)} AZN
                  </p>
                  <p className="text-xs text-gray-400">{car.views} baxış</p>
                </div>
                <Link href={`/cars/${car.slug}`}>
                  <Button variant="ghost" size="sm">Gör</Button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
