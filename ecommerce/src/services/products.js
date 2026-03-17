import {
  dbGetProductById,
  dbGetRelatedProducts,
  dbSearchProducts,
} from "../db/products";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

function apiUrl(pathnameAndQuery) {
  const base = (API_BASE || "").replace(/\/$/, "");
  return `${base}${pathnameAndQuery}`;
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Request failed (${res.status}): ${text || url}`);
  }
  return res.json();
}

export async function getProductById(productId) {
  if (API_BASE) {
    return fetchJson(apiUrl(`/products/${productId}`));
  }
  return dbGetProductById(productId);
}

export async function getRelatedProducts(productId) {
  if (API_BASE) {
    return fetchJson(apiUrl(`/products/${productId}/related`));
  }
  return dbGetRelatedProducts(productId);
}

export async function searchProducts(query) {
  if (API_BASE) {
    const q = encodeURIComponent(query ?? "");
    return fetchJson(apiUrl(`/products?search=${q}`));
  }
  return dbSearchProducts(query);
}
