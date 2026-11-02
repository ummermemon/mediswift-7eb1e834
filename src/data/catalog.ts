import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  Baby,
  CupSoda,
  Heart,
  Leaf,
  Pill,
  SprayCan,
  Stethoscope,
} from "lucide-react";

import catWellness from "@/assets/cat-wellness.jpg";
import catPersonal from "@/assets/cat-personal.jpg";
import catDevices from "@/assets/cat-devices.jpg";
import catMedicines from "@/assets/cat-medicines.jpg";
import catElderly from "@/assets/cat-elderly.jpg";

/**
 * Central dummy catalog used across the storefront.
 *
 * Everything here is static placeholder data. When the backend is ready,
 * each type below maps 1:1 to a database table and the lookup helpers
 * at the bottom become server queries — pages keep working unchanged.
 */

export type Subcategory = {
  slug: string;
  name: string;
};

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  Icon: LucideIcon;
  subcategories: Subcategory[];
};

export type Product = {
  slug: string;
  name: string;
  pack: string;
  price: number; // in rupees
  mrp: number; // in rupees
  rating: number;
  image: string;
  category: string; // Category slug
  subcategory: string; // Subcategory slug
  manufacturer: string;
  description: string;
  bestSeller?: boolean;
  requiresRx?: boolean;
};

export type Pharmacy = {
  slug: string;
  name: string;
  area: string;
  distance: string;
  eta: string;
  rating: number;
  open: boolean;
  hours: string;
  about: string;
  productSlugs: string[]; // Products stocked by this pharmacy
};

// ------------------------------------------------------------------ data

export const categories: Category[] = [
  {
    slug: "medicines",
    name: "Medicines",
    tagline: "Allopathy, antibiotics & daily essentials",
    image: catMedicines,
    Icon: Pill,
    subcategories: [
      { slug: "pain-relief", name: "Pain Relief" },
      { slug: "antibiotics", name: "Antibiotics" },
      { slug: "acidity", name: "Acidity & Digestion" },
    ],
  },
  {
    slug: "healthcare-devices",
    name: "Healthcare Devices",
    tagline: "Monitors, machines & health devices",
    image: catDevices,
    Icon: Stethoscope,
    subcategories: [
      { slug: "bp-monitors", name: "BP Monitors" },
      { slug: "thermometers", name: "Thermometers" },
      { slug: "glucometers", name: "Glucometers" },
    ],
  },
  {
    slug: "personal-care",
    name: "Personal Care",
    tagline: "Skin, hair & daily hygiene",
    image: catPersonal,
    Icon: SprayCan,
    subcategories: [
      { slug: "face-care", name: "Face Care" },
      { slug: "hair-care", name: "Hair Care" },
    ],
  },
  {
    slug: "baby-care",
    name: "Baby Care",
    tagline: "Gentle care for your little ones",
    image: catPersonal,
    Icon: Baby,
    subcategories: [
      { slug: "baby-skin", name: "Baby Skin Care" },
      { slug: "diapers", name: "Diapering" },
    ],
  },
  {
    slug: "health-drinks",
    name: "Health Drinks",
    tagline: "Nutrition & protein for every day",
    image: catWellness,
    Icon: CupSoda,
    subcategories: [
      { slug: "nutrition-drinks", name: "Nutrition Drinks" },
      { slug: "protein", name: "Protein Supplements" },
    ],
  },
  {
    slug: "wellness",
    name: "Wellness",
    tagline: "Vitamins & immunity essentials",
    image: catWellness,
    Icon: Heart,
    subcategories: [
      { slug: "vitamins", name: "Vitamins" },
      { slug: "supplements", name: "Supplements" },
    ],
  },
  {
    slug: "ayurveda",
    name: "Ayurveda",
    tagline: "Time-tested herbal remedies",
    image: catWellness,
    Icon: Leaf,
    subcategories: [
      { slug: "herbal-remedies", name: "Herbal Remedies" },
      { slug: "chyawanprash", name: "Chyawanprash" },
    ],
  },
  {
    slug: "elderly-care",
    name: "Elderly Care",
    tagline: "Care & comfort for loved ones",
    image: catElderly,
    Icon: Accessibility,
    subcategories: [
      { slug: "bone-joint", name: "Bone & Joint Care" },
      { slug: "senior-nutrition", name: "Senior Nutrition" },
    ],
  },
];

export const products: Product[] = [
  // Medicines
  {
    slug: "paracetamol-650mg",
    name: "Paracetamol 650mg",
    pack: "Strip of 15 tablets",
    price: 32,
    mrp: 40,
    rating: 4.8,
    image: catMedicines,
    category: "medicines",
    subcategory: "pain-relief",
    manufacturer: "Micro Labs",
    description:
      "Paracetamol 650mg is a mild analgesic and antipyretic used to relieve headaches, body aches and fever. Take as directed by your physician.",
    bestSeller: true,
    requiresRx: false,
  },
  {
    slug: "ibuprofen-400mg",
    name: "Ibuprofen 400mg",
    pack: "Strip of 10 tablets",
    price: 28,
    mrp: 35,
    rating: 4.5,
    image: catMedicines,
    category: "medicines",
    subcategory: "pain-relief",
    manufacturer: "Cipla",
    description:
      "Ibuprofen 400mg is a non-steroidal anti-inflammatory drug that relieves pain, swelling and fever.",
    requiresRx: true,
  },
  {
    slug: "azithromycin-500mg",
    name: "Azithromycin 500mg",
    pack: "Strip of 5 tablets",
    price: 118,
    mrp: 145,
    rating: 4.6,
    image: catMedicines,
    category: "medicines",
    subcategory: "antibiotics",
    manufacturer: "Alembic",
    description:
      "Azithromycin is a broad-spectrum antibiotic used to treat a variety of bacterial infections. Complete the full course as prescribed.",
    requiresRx: true,
  },
  {
    slug: "pantoprazole-40mg",
    name: "Pantoprazole 40mg",
    pack: "Strip of 15 capsules",
    price: 105,
    mrp: 132,
    rating: 4.5,
    image: catMedicines,
    category: "medicines",
    subcategory: "acidity",
    manufacturer: "Alkem",
    description:
      "Pantoprazole reduces the amount of acid produced in the stomach and helps relieve acidity and heartburn.",
    requiresRx: true,
  },

  // Healthcare devices
  {
    slug: "digital-bp-monitor",
    name: "Digital BP Monitor",
    pack: "1 device with cuff",
    price: 1899,
    mrp: 2499,
    rating: 4.7,
    image: catDevices,
    category: "healthcare-devices",
    subcategory: "bp-monitors",
    manufacturer: "Omron",
    description:
      "Fully automatic upper-arm blood pressure monitor with irregular heartbeat detection and 60-reading memory.",
    bestSeller: true,
  },
  {
    slug: "digital-thermometer",
    name: "Digital Thermometer",
    pack: "1 device",
    price: 249,
    mrp: 349,
    rating: 4.5,
    image: catDevices,
    category: "healthcare-devices",
    subcategory: "thermometers",
    manufacturer: "Dr Trust",
    description:
      "Fast and accurate digital thermometer with fever alarm and last-reading memory.",
    bestSeller: true,
  },
  {
    slug: "glucometer-kit",
    name: "Glucometer Kit",
    pack: "1 device + 25 strips",
    price: 1299,
    mrp: 1699,
    rating: 4.4,
    image: catDevices,
    category: "healthcare-devices",
    subcategory: "glucometers",
    manufacturer: "Accu-Chek",
    description:
      "Easy-to-use blood glucose monitoring kit with 25 test strips, lancing device and carry case.",
  },

  // Personal care
  {
    slug: "gentle-daily-face-wash",
    name: "Gentle Daily Face Wash",
    pack: "100 ml tube",
    price: 199,
    mrp: 260,
    rating: 4.4,
    image: catPersonal,
    category: "personal-care",
    subcategory: "face-care",
    manufacturer: "Cetaphil",
    description:
      "Soap-free, dermatologist-tested face wash that cleanses without stripping the skin's natural moisture.",
    bestSeller: true,
  },
  {
    slug: "anti-hairfall-shampoo",
    name: "Anti-Hairfall Shampoo",
    pack: "340 ml bottle",
    price: 249,
    mrp: 320,
    rating: 4.3,
    image: catPersonal,
    category: "personal-care",
    subcategory: "hair-care",
    manufacturer: "L'Oreal",
    description:
      "Strengthens hair from the roots and reduces hair fall with regular use.",
  },

  // Baby care
  {
    slug: "baby-lotion-200ml",
    name: "Baby Lotion",
    pack: "200 ml bottle",
    price: 249,
    mrp: 299,
    rating: 4.6,
    image: catPersonal,
    category: "baby-care",
    subcategory: "baby-skin",
    manufacturer: "Himalaya",
    description:
      "Light, non-greasy lotion with olive oil and country mallow that keeps delicate baby skin soft.",
  },
  {
    slug: "baby-diapers-medium",
    name: "Baby Diaper Pants (M)",
    pack: "Pack of 36",
    price: 649,
    mrp: 799,
    rating: 4.5,
    image: catPersonal,
    category: "baby-care",
    subcategory: "diapers",
    manufacturer: "Pampers",
    description:
      "12-hour absorption diaper pants with soft elastic waistband for medium-size babies (7–12 kg).",
  },

  // Health drinks
  {
    slug: "protein-powder-chocolate",
    name: "Protein Powder — Chocolate",
    pack: "500 g jar",
    price: 1299,
    mrp: 1650,
    rating: 4.5,
    image: catWellness,
    category: "health-drinks",
    subcategory: "protein",
    manufacturer: "Protinex",
    description:
      "High-protein nutritional drink mix with 25 vitamins and minerals for daily strength and immunity.",
  },
  {
    slug: "nutrition-drink-refill",
    name: "Health & Nutrition Drink",
    pack: "500 g refill pack",
    price: 289,
    mrp: 355,
    rating: 4.4,
    image: catWellness,
    category: "health-drinks",
    subcategory: "nutrition-drinks",
    manufacturer: "Horlicks",
    description:
      "Scientifically designed nutrition drink that supports growth, immunity and bone strength.",
  },

  // Wellness
  {
    slug: "vitamin-c-1000mg",
    name: "Vitamin C 1000mg Tablets",
    pack: "Bottle of 60 tablets",
    price: 349,
    mrp: 449,
    rating: 4.6,
    image: catWellness,
    category: "wellness",
    subcategory: "vitamins",
    manufacturer: "Zincovit",
    description:
      "Effervescent-free Vitamin C tablets that support immunity, skin health and daily antioxidant needs.",
    bestSeller: true,
  },
  {
    slug: "omega-3-fish-oil",
    name: "Omega 3 Fish Oil",
    pack: "Bottle of 60 capsules",
    price: 599,
    mrp: 799,
    rating: 4.6,
    image: catWellness,
    category: "wellness",
    subcategory: "supplements",
    manufacturer: "Wow",
    description:
      "Triple-strength Omega 3 capsules that support heart, brain and joint health.",
    bestSeller: true,
  },

  // Ayurveda
  {
    slug: "chyawanprash-special",
    name: "Chyawanprash Special",
    pack: "500 g jar",
    price: 355,
    mrp: 420,
    rating: 4.6,
    image: catWellness,
    category: "ayurveda",
    subcategory: "chyawanprash",
    manufacturer: "Dabur",
    description:
      "Ayurvedic immunity booster made with 40+ herbs, amla and ghee. Two spoons a day for the whole family.",
  },
  {
    slug: "ashwagandha-tablets",
    name: "Ashwagandha Tablets",
    pack: "Bottle of 60 tablets",
    price: 249,
    mrp: 320,
    rating: 4.5,
    image: catWellness,
    category: "ayurveda",
    subcategory: "herbal-remedies",
    manufacturer: "Himalaya",
    description:
      "Pure ashwagandha extract tablets that help manage stress, improve energy and support restful sleep.",
  },

  // Elderly care
  {
    slug: "calcium-d3-softgels",
    name: "Calcium + D3 Softgels",
    pack: "Bottle of 30 softgels",
    price: 279,
    mrp: 359,
    rating: 4.5,
    image: catElderly,
    category: "elderly-care",
    subcategory: "bone-joint",
    manufacturer: "Sun Pharma",
    description:
      "Calcium carbonate with Vitamin D3 softgels that support bone strength and prevent deficiencies.",
    bestSeller: true,
  },
  {
    slug: "multivitamin-seniors",
    name: "Multivitamin for Seniors",
    pack: "Bottle of 30 tablets",
    price: 429,
    mrp: 549,
    rating: 4.7,
    image: catElderly,
    category: "elderly-care",
    subcategory: "senior-nutrition",
    manufacturer: "Revital",
    description:
      "Complete multivitamin formulated for adults 50+ with ginseng, vitamins and minerals.",
    bestSeller: true,
  },
];

export const pharmacies: Pharmacy[] = [
  {
    slug: "mediswift-thaltej",
    name: "MediSwift Pharmacy — Thaltej",
    area: "Thaltej, SG Highway",
    distance: "1.2 km",
    eta: "18 min",
    rating: 4.7,
    open: true,
    hours: "Open till 11:00 PM",
    about:
      "Our flagship MediSwift store with the full medicine and wellness range, cold storage for sensitive medicines and express 30-minute delivery.",
    productSlugs: [
      "paracetamol-650mg",
      "digital-bp-monitor",
      "vitamin-c-1000mg",
      "gentle-daily-face-wash",
      "calcium-d3-softgels",
      "multivitamin-seniors",
      "omega-3-fish-oil",
      "digital-thermometer",
    ],
  },
  {
    slug: "lifecare-chemist",
    name: "LifeCare Chemist",
    area: "Bodakdev",
    distance: "2.4 km",
    eta: "24 min",
    rating: 4.5,
    open: true,
    hours: "Open 24 hours",
    about:
      "A 24-hour neighbourhood chemist trusted for prescription medicines, surgical items and emergency supplies.",
    productSlugs: [
      "paracetamol-650mg",
      "ibuprofen-400mg",
      "azithromycin-500mg",
      "pantoprazole-40mg",
      "digital-thermometer",
      "vitamin-c-1000mg",
    ],
  },
  {
    slug: "wellness-medico-store",
    name: "Wellness Medico Store",
    area: "Vastrapur Lake Road",
    distance: "3.1 km",
    eta: "29 min",
    rating: 4.4,
    open: true,
    hours: "Open till 10:30 PM",
    about:
      "Specialised in wellness, ayurveda and personal care with a curated range of nutrition and mother & baby products.",
    productSlugs: [
      "vitamin-c-1000mg",
      "omega-3-fish-oil",
      "chyawanprash-special",
      "ashwagandha-tablets",
      "protein-powder-chocolate",
      "baby-lotion-200ml",
    ],
  },
  {
    slug: "shree-medical-general",
    name: "Shree Medical & General",
    area: "Makarba",
    distance: "4.6 km",
    eta: "35 min",
    rating: 4.2,
    open: false,
    hours: "Opens at 8:00 AM",
    about:
      "Family-run medical store stocking medicines, devices and daily essentials for the Makarba neighbourhood.",
    productSlugs: [
      "paracetamol-650mg",
      "digital-bp-monitor",
      "glucometer-kit",
      "nutrition-drink-refill",
      "anti-hairfall-shampoo",
    ],
  },
];

// -------------------------------------------------------------- helpers

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getSubcategory(
  slug: string,
): { subcategory: Subcategory; category: Category } | undefined {
  for (const category of categories) {
    const subcategory = category.subcategories.find((s) => s.slug === slug);
    if (subcategory) return { subcategory, category };
  }
  return undefined;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getPharmacy(slug: string): Pharmacy | undefined {
  return pharmacies.find((p) => p.slug === slug);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) =>
    [p.name, p.manufacturer, p.pack].some((field) => field.toLowerCase().includes(q)),
  );
}

export function bestSellers(): Product[] {
  return products.filter((p) => p.bestSeller);
}

/** Discount percentage as a whole number, e.g. 22 for ₹449 → ₹349. */
export function discountPercent(p: Product): number {
  return Math.round(((p.mrp - p.price) / p.mrp) * 100);
}
