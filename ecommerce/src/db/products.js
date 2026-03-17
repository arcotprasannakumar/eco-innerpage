import desktop1 from "../assets/productimages/desktop1.jpg";
import desktop2 from "../assets/productimages/desktop2.jpg";
import desktop3 from "../assets/productimages/desktop3.jpg";
import desktop4 from "../assets/productimages/desktop4.jpg";

const PRODUCTS = [
  {
    id: "iphone-15",
    brand: "Apple",
    title: "iPhone 15",
    subtitle: "128GB Storage",
    price: 799,
    currency: "USD",
    rating: 4.7,
    ratingCount: 231,
    stockStatus: "in_stock",
    description:
      "Latest Apple smartphone with A17 chip and advanced camera system. Designed for fast performance, great battery life, and crisp display.",
    highlights: [
      { title: "Titanium Design", body: "Strong and lightweight body." },
      { title: "A17 Pro Chip", body: "Faster performance and graphics." },
      { title: "Next-gen Camera", body: "Capture professional photos." },
    ],
    images: [desktop1, desktop2, desktop3, desktop4],
    specs: [
      ["Processor", "A17 Pro"],
      ["Display", "6.1 inch OLED"],
      ["RAM", "8GB"],
      ["Storage", "128GB"],
      ["Camera", "48MP"],
      ["Battery", "4500mAh"],
    ],
    reviews: [
      {
        id: "r1",
        name: "John Doe",
        title: "Great upgrade",
        rating: 5,
        body: "Amazing phone. Camera quality is incredible and performance is super smooth.",
        date: "2026-03-10",
      },
      {
        id: "r2",
        name: "Priya",
        title: "Battery is solid",
        rating: 4,
        body: "Display is bright and battery lasts the whole day for my usage.",
        date: "2026-03-02",
      },
    ],
    relatedProductIds: ["pixel-9", "galaxy-s25", "oneplus-13", "iphone-15-pro"],
  },
  {
    id: "pixel-9",
    brand: "Google",
    title: "Pixel 9",
    subtitle: "128GB Storage",
    price: 699,
    currency: "USD",
    rating: 4.6,
    ratingCount: 184,
    stockStatus: "in_stock",
    description: "Clean Android experience with excellent computational photography.",
    highlights: [{ title: "AI Camera", body: "Portraits and low-light shots shine." }],
    images: [desktop2, desktop1, desktop3, desktop4],
    specs: [["Display", "6.2 inch OLED"], ["Storage", "128GB"]],
    reviews: [],
    relatedProductIds: ["iphone-15", "galaxy-s25", "oneplus-13", "iphone-15-pro"],
  },
  {
    id: "galaxy-s25",
    brand: "Samsung",
    title: "Galaxy S25",
    subtitle: "256GB Storage",
    price: 749,
    currency: "USD",
    rating: 4.5,
    ratingCount: 142,
    stockStatus: "in_stock",
    description: "A flagship with a gorgeous display and versatile camera setup.",
    highlights: [{ title: "Bright Display", body: "Crisp and vibrant in sunlight." }],
    images: [desktop3, desktop1, desktop2, desktop4],
    specs: [["Display", "6.3 inch AMOLED"], ["Storage", "256GB"]],
    reviews: [],
    relatedProductIds: ["iphone-15", "pixel-9", "oneplus-13", "iphone-15-pro"],
  },
  {
    id: "oneplus-13",
    brand: "OnePlus",
    title: "OnePlus 13",
    subtitle: "256GB Storage",
    price: 649,
    currency: "USD",
    rating: 4.4,
    ratingCount: 96,
    stockStatus: "in_stock",
    description: "Fast performance and rapid charging in a clean, modern design.",
    highlights: [{ title: "Fast Charging", body: "Power up quickly and stay moving." }],
    images: [desktop4, desktop2, desktop3, desktop1],
    specs: [["Charging", "Fast charging"], ["Storage", "256GB"]],
    reviews: [],
    relatedProductIds: ["iphone-15", "pixel-9", "galaxy-s25", "iphone-15-pro"],
  },
  {
    id: "iphone-15-pro",
    brand: "Apple",
    title: "iPhone 15 Pro",
    subtitle: "256GB Storage",
    price: 999,
    currency: "USD",
    rating: 4.8,
    ratingCount: 308,
    stockStatus: "in_stock",
    description: "Pro camera features and premium materials for power users.",
    highlights: [{ title: "Pro Camera", body: "More control for creators." }],
    images: [desktop1, desktop3, desktop2, desktop4],
    specs: [["Storage", "256GB"], ["Camera", "Pro camera system"]],
    reviews: [],
    relatedProductIds: ["iphone-15", "pixel-9", "galaxy-s25", "oneplus-13"],
  },
];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function dbGetProductById(productId) {
  await delay(250);
  return PRODUCTS.find((p) => p.id === productId) ?? null;
}

export async function dbGetRelatedProducts(productId) {
  await delay(150);
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return [];
  return product.relatedProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);
}

export async function dbSearchProducts(query) {
  await delay(150);
  const q = (query ?? "").trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter((p) => `${p.brand} ${p.title}`.toLowerCase().includes(q)).slice(0, 8);
}

