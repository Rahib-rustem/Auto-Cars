export type DealScore = "good" | "normal" | "overpriced";
export type FuelType = "benzin" | "dizel" | "elektrik" | "hibrid" | "qaz";
export type TransmissionType = "avtomat" | "mexaniki" | "yarıavtomat";
export type DriveType = "ön" | "arxa" | "4x4";
export type ConditionType = "yeni" | "işlənmiş";
export type ListingStatus = "active" | "sold" | "pending";

export interface CarImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface Seller {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  isDealer: boolean;
  trustScore: number;
  totalListings: number;
  memberSince: string;
  verified: boolean;
}

export interface Car {
  id: string;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  marketPrice?: number;
  dealScore?: DealScore;
  mileage: number;
  fuelType: FuelType;
  transmission: TransmissionType;
  driveType: DriveType;
  engineVolume: number;
  horsepower?: number;
  color: string;
  condition: ConditionType;
  description: string;
  images: CarImage[];
  videoUrl?: string;
  location: string;
  city: string;
  seller: Seller;
  isPremium: boolean;
  isFeatured: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
  status: ListingStatus;
  features: string[];
  vin?: string;
}

export interface CarFilters {
  brand?: string;
  model?: string;
  yearFrom?: number;
  yearTo?: number;
  priceFrom?: number;
  priceTo?: number;
  mileageFrom?: number;
  mileageTo?: number;
  fuelType?: FuelType;
  transmission?: TransmissionType;
  driveType?: DriveType;
  city?: string;
  condition?: ConditionType;
  dealScore?: DealScore;
  search?: string;
  sortBy?: "price_asc" | "price_desc" | "newest" | "oldest" | "mileage_asc";
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  isDealer: boolean;
  trustScore: number;
  totalListings: number;
  memberSince: string;
  verified: boolean;
  favorites: string[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}
