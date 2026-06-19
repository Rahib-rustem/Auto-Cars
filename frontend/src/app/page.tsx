import type { Metadata } from "next";
import Link from "next/link";
import { PlusCircle, ChevronRight } from "lucide-react";
import { HeroSearch } from "@/components/home/hero-search";
import { StatsBar } from "@/components/home/stats-bar";
import { FeaturedCars } from "@/components/home/featured-cars";
import { BrandGrid } from "@/components/home/brand-grid";
import { WhyUs } from "@/components/home/why-us";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteConfig.url}/cars?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 py-16 md:py-24"
        aria-labelledby="hero-heading"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-400/10 blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 text-sm text-white/90 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {" "}24,850+ aktiv elan
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Azərbaycanın Ən Böyük
            <br />
            <span className="text-blue-200">Avtomobil Bazarı</span>
          </h1>

          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            AI qiymət analizi, satıcı reytinqi və video elanlarla ən yaxşı avtomobili tapın.
          </p>

          <div className="mt-10">
            <HeroSearch />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/cars">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
              >
                Bütün elanlar
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/create-car">
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 shadow-lg"
              >
                <PlusCircle className="h-5 w-5" />
                Elan yaz — Pulsuz
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* Featured Cars */}
      <FeaturedCars />

      {/* Brand Grid */}
      <BrandGrid />

      {/* Why Us */}
      <WhyUs />

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700" aria-labelledby="cta-heading">
        <div className="container mx-auto px-4 text-center">
          <h2 id="cta-heading" className="text-3xl font-bold text-white mb-4">
            Avtomobilinizi satmaq istəyirsiniz?
          </h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Pulsuz elan yerləşdirin, minlərlə alıcıya çatın. 2 dəqiqədə hazır!
          </p>
          <Link href="/create-car">
            <Button size="xl" className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl font-bold">
              <PlusCircle className="h-5 w-5" />
              İndi Elan Yaz
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
