import { MetadataRoute } from "next";
import { mockCars } from "@/data/mock-cars";
import { siteConfig } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const carRoutes = mockCars.map((car) => ({
    url: `${siteConfig.url}/cars/${car.slug}`,
    lastModified: car.updatedAt,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [
    { url: siteConfig.url, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/cars`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.9 },
    { url: `${siteConfig.url}/create-car`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    ...carRoutes,
  ];
}
