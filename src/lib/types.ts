export type Locale = "en" | "fa" | "ps";
export type PropertyType =
  | "house"
  | "apartment"
  | "villa"
  | "commercial"
  | "office"
  | "land"
  | "luxury";
export type ListingType = "buy" | "rent";
export type Status = "available" | "sold" | "rented";

export interface Property {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  price: number;
  listingType: ListingType;
  type: PropertyType;
  status: Status;
  bedrooms: number;
  bathrooms: number;
  area: number;
  yearBuilt: number;
  location: string;
  district: string;
  address: string;
  images: string[];
  amenities: string[];
  features: string[];
  featured: boolean;
  agentId: string;
  lat?: number;
  lng?: number;
}

export interface Agent {
  id: string;
  name: string;
  position: Record<Locale, string>;
  photo: string;
  experience: number;
  phone: string;
  whatsapp: string;
  email: string;
  listings: number;
  rating: number;
}

export interface Location {
  id: string;
  name: string;
  nameFa: string;
  namePs: string;
  image: string;
  description: Record<Locale, string>;
  propertyCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: Record<Locale, string>;
  location: string;
}
