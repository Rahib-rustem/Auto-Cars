import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Eye,
  Calendar,
  Gauge,
  Fuel,
  Settings2,
  Zap,
  ChevronRight,
} from "lucide-react";
import { getCarById, getCars } from "@/lib/api";
import { formatPrice, formatMileage, formatNumber, timeAgo } from "@/lib/utils";
import { CarImageGallery } from "@/components/cars/car-image-gallery";
import { DealScoreCard } from "@/components/cars/deal-score-card";
import { SellerCard } from "@/components/cars/seller-card";
import { CarActions } from "@/components/cars/car-actions";
import { CarCard } from "@/components/cars/car-card";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = await getCarById(slug);
  if (!car) return { title: "Elan tapılmadı" };

  return {
    title: car.title,
    description: `${car.title} — ${formatPrice(car.price)}. ${car.year} il, ${formatMileage(car.mileage)}, ${car.fuelType}. ${car.city}.`,
    openGraph: {
      title: car.title,
      description: `${formatPrice(car.price)} | ${car.year} | ${formatMileage(car.mileage)}`,
      images: car.images[0] ? [{ url: car.images[0].url, alt: car.title }] : [],
    },
    alternates: { canonical: `/cars/${car.slug}` },
  };
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params;
  const car = await getCarById(slug);
  if (!car) notFound();

  const similar = await getCars({ brand: car.brand, limit: 3 });
  const similarCars = similar.data.filter((c) => c.id !== car.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: car.title,
    description: car.description,
    image: car.images.map((img) => img.url),
    offers: {
      "@type": "Offer",
      price: car.price,
      priceCurrency: "AZN",
      availability: car.status === "active" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": car.seller.isDealer ? "Organization" : "Person",
        name: car.seller.name,
      },
    },
    vehicleConfiguration: car.condition,
    modelDate: car.year,
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: car.mileage,
      unitCode: "KMT",
    },
  };

  const specs = [
    { icon: Calendar, label: "İl", value: car.year },
    { icon: Gauge, label: "Yürüş", value: formatMileage(car.mileage) },
    { icon: Fuel, label: "Yanacaq", value: car.fuelType },
    { icon: Settings2, label: "Sürətlər", value: car.transmission },
    { icon: Zap, label: "Çəkiş", value: car.driveType },
    { icon: Settings2, label: "Motor", value: `${car.engineVolume}L` },
    ...(car.horsepower ? [{ icon: Zap, label: "At gücü", value: `${car.horsepower} a.g.` }] : []),
    { icon: MapPin, label: "Rəng", value: car.color },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1 text-sm text-gray-500">
            <li><Link href="/" className="hover:text-blue-600 transition-colors">Ana səhifə</Link></li>
            <li><ChevronRight className="h-3.5 w-3.5" /></li>
            <li><Link href="/cars" className="hover:text-blue-600 transition-colors">Elanlar</Link></li>
            <li><ChevronRight className="h-3.5 w-3.5" /></li>
            <li><Link href={`/cars?brand=${car.brand}`} className="hover:text-blue-600 transition-colors">{car.brand}</Link></li>
            <li><ChevronRight className="h-3.5 w-3.5" /></li>
            <li className="text-gray-900 dark:text-gray-100 truncate max-w-48" aria-current="page">{car.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <CarImageGallery images={car.images} title={car.title} />

            {/* Title & Price */}
            <div>
              <div className="flex flex-wrap items-start gap-2 mb-2">
                {car.isPremium && <Badge variant="premium">⭐ Premium</Badge>}
                {car.isFeatured && <Badge variant="default">Tövsiyə edilir</Badge>}
                <Badge variant="secondary">{car.condition === "yeni" ? "Yeni" : "İşlənmiş"}</Badge>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 md:text-3xl">
                {car.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <p className="text-3xl font-extrabold text-blue-600">{formatPrice(car.price)}</p>
                {car.marketPrice && car.dealScore === "good" && (
                  <div className="text-sm text-gray-400">
                    <span className="line-through">{formatPrice(car.marketPrice)}</span>
                    <span className="ml-2 text-emerald-600 font-semibold">
                      -{Math.round(((car.marketPrice - car.price) / car.marketPrice) * 100)}%
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{car.location}</span>
                <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{formatNumber(car.views)} baxış</span>
                <span>{timeAgo(car.createdAt)}</span>
              </div>
            </div>

            {/* AI Deal Score */}
            <DealScoreCard
              price={car.price}
              marketPrice={car.marketPrice}
              dealScore={car.dealScore}
            />

            {/* Specs Grid */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Texniki məlumatlar</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Icon className="h-3.5 w-3.5" />
                      {label}
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm capitalize">
                      {String(value)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">Elanın təsviri</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                {car.description}
              </p>
            </div>

            {/* Features */}
            {car.features.length > 0 && (
              <div className="rounded-2xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Avadanlıqlar</h2>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {car.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIN */}
            {car.vin && (
              <div className="rounded-2xl border border-gray-100 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <p className="text-sm text-gray-500">
                  VIN: <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">{car.vin}</span>
                </p>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-4">
            <div className="lg:sticky lg:top-24 space-y-4">
              <SellerCard seller={car.seller} />

              <CarActions carId={car.id} carTitle={car.title} />

              {/* Safety Tips */}
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4">
                <h3 className="text-sm font-semibold text-amber-900 dark:text-amber-400 mb-2">
                  🔐 Təhlükəsizlik məsləhətləri
                </h3>
                <ul className="text-xs text-amber-800 dark:text-amber-300 space-y-1">
                  <li>• Avtomobili şəxsən görüşüb yoxlayın</li>
                  <li>• Ödənişi bank vasitəsilə edin</li>
                  <li>• Sənədsiz əməliyyat etməyin</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Cars */}
        {similarCars.length > 0 && (
          <section className="mt-12" aria-labelledby="similar-heading">
            <h2 id="similar-heading" className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Oxşar Elanlar
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similarCars.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
