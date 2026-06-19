import { Car, CarFilters, PaginatedResponse } from "@/types";
import { mockCars } from "@/data/mock-cars";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

async function fetcher<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}

// --- Cars API ---
export async function getCars(filters: CarFilters = {}): Promise<PaginatedResponse<Car>> {
  // Mock implementation — replace with real API call
  let results = [...mockCars];

  if (filters.brand) results = results.filter((c) => c.brand === filters.brand);
  if (filters.city) results = results.filter((c) => c.city === filters.city);
  if (filters.fuelType) results = results.filter((c) => c.fuelType === filters.fuelType);
  if (filters.transmission) results = results.filter((c) => c.transmission === filters.transmission);
  if (filters.yearFrom) results = results.filter((c) => c.year >= filters.yearFrom!);
  if (filters.yearTo) results = results.filter((c) => c.year <= filters.yearTo!);
  if (filters.priceFrom) results = results.filter((c) => c.price >= filters.priceFrom!);
  if (filters.priceTo) results = results.filter((c) => c.price <= filters.priceTo!);
  if (filters.dealScore) results = results.filter((c) => c.dealScore === filters.dealScore);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.brand.toLowerCase().includes(q) ||
        c.model.toLowerCase().includes(q)
    );
  }

  if (filters.sortBy === "price_asc") results.sort((a, b) => a.price - b.price);
  else if (filters.sortBy === "price_desc") results.sort((a, b) => b.price - a.price);
  else if (filters.sortBy === "mileage_asc") results.sort((a, b) => a.mileage - b.mileage);

  const page = filters.page ?? 1;
  const limit = filters.limit ?? 20;
  const start = (page - 1) * limit;
  const data = results.slice(start, start + limit);

  return {
    data,
    total: results.length,
    page,
    limit,
    totalPages: Math.ceil(results.length / limit),
  };
}

export async function getCarById(id: string): Promise<Car | null> {
  return mockCars.find((c) => c.id === id || c.slug === id) ?? null;
}

export async function getFeaturedCars(): Promise<Car[]> {
  return mockCars.filter((c) => c.isFeatured).slice(0, 6);
}

export async function getPremiumCars(): Promise<Car[]> {
  return mockCars.filter((c) => c.isPremium).slice(0, 3);
}

export { fetcher };
