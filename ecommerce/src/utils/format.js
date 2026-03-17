export function formatMoney(amount, currency = "USD") {
  const value = Number(amount);
  if (!Number.isFinite(value)) return "";
  return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(value);
}

export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

