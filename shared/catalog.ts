export type Language = "en" | "fr" | "ar";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  description: string;
  colors: string[];
  stock: number;
  category: string;
  tags: string[];
  images: string[];
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
  available?: boolean;
};

export type StoreSettings = {
  whatsappNumber: string;
  instagramUrl: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  deliveryAreas: string[];
  storeEmail: string;
};

export const categories = [
  "All frames",
  "Men’s Sunglasses",
  "Women’s Sunglasses",
  "Unisex",
  "Retro Collection",
  "Square Frames",
  "Metal Frames",
  "New Arrivals",
] as const;

const imageBase = "/manus-storage/async-images/sj43TWwUqAkVu0P48JPmUu/";

export const sampleProducts: Product[] = [
  {
    id: "noir-01",
    slug: "noir-01",
    name: "Noir 01",
    price: 349,
    description: "A confident square silhouette with a clean, graphic profile made for everyday city light.",
    colors: ["Jet black", "Smoke"],
    stock: 12,
    category: "Square Frames",
    tags: ["Unisex", "Men’s Sunglasses", "Women’s Sunglasses"],
    images: [`${imageBase}image-2.webp`],
    featured: true,
    bestSeller: true,
    available: true,
  },
  {
    id: "argent-02",
    slug: "argent-02",
    name: "Argent 02",
    price: 429,
    description: "A slim metal frame with a bright, precise line that keeps the rest of your look in focus.",
    colors: ["Silver", "Graphite"],
    stock: 8,
    category: "Metal Frames",
    tags: ["Unisex", "New Arrivals"],
    images: [`${imageBase}image-3.webp`],
    featured: true,
    newArrival: true,
    available: true,
  },
  {
    id: "sienna-03",
    slug: "sienna-03",
    name: "Sienna 03",
    price: 389,
    description: "Warm tortoise tones and a softly rounded shape for a relaxed, unmistakably modern finish.",
    colors: ["Amber", "Dark tortoise"],
    stock: 5,
    category: "Retro Collection",
    tags: ["Women’s Sunglasses", "Unisex"],
    images: [`${imageBase}image-4.webp`],
    featured: true,
    bestSeller: true,
    available: true,
  },
  {
    id: "crystal-04",
    slug: "crystal-04",
    name: "Crystal 04",
    price: 369,
    description: "A light, geometric profile that adds clarity to a layered look without overworking it.",
    colors: ["Clear", "Soft grey"],
    stock: 16,
    category: "New Arrivals",
    tags: ["Women’s Sunglasses", "Unisex"],
    images: [`${imageBase}image-5.webp`],
    newArrival: true,
    available: true,
  },
  {
    id: "midnight-05",
    slug: "midnight-05",
    name: "Midnight 05",
    price: 449,
    description: "A bold rounded frame with a deep black finish and a calm, sculpted presence.",
    colors: ["Black", "Slate"],
    stock: 4,
    category: "Men’s Sunglasses",
    tags: ["Men’s Sunglasses", "Square Frames"],
    images: [`${imageBase}image-2.webp`],
    bestSeller: true,
    available: true,
  },
  {
    id: "linea-06",
    slug: "linea-06",
    name: "Linea 06",
    price: 319,
    description: "A versatile everyday frame with a quieter line and a little more room to move.",
    colors: ["Silver", "Black"],
    stock: 9,
    category: "Women’s Sunglasses",
    tags: ["Women’s Sunglasses", "Metal Frames"],
    images: [`${imageBase}image-3.webp`],
    available: true,
  },
];

export const defaultSettings: StoreSettings = {
  whatsappNumber: "212656405188",
  instagramUrl: "https://www.instagram.com/aa__lens?knvt=b2hlMHZtaGg3b3Uz&utm_source=qr",
  deliveryFee: 35,
  freeDeliveryThreshold: 700,
  deliveryAreas: ["Casablanca", "Rabat", "Marrakech", "Tangier", "Agadir", "Fes"],
  storeEmail: "hello@aaeyewear.ma",
};

export function formatMad(value: number) {
  return `${new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(value)} DH`;
}
