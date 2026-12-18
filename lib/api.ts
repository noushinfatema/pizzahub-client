// Strip trailing slashes: a trailing-slash env value (e.g. "https://api.vercel.app/")
// would produce "//api/..." URLs, which Vercel 308-redirects — and browsers reject
// preflight redirects, breaking every request with "Failed to fetch".
const BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/+$/, "");

export const CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
] as const;

export async function apiFetch<T = any>(
  path: string,
  init: RequestInit = {}
): Promise<{ data: T; total?: number; page?: number; totalPages?: number }> {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init.headers || {}) },
    ...init,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || `Request failed (${res.status})`);
  }
  return json;
}

export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("image", file);
  const res = await fetch(`${BASE}/api/upload/image`, {
    method: "POST",
    body: form,
    credentials: "include",
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.data?.url) {
    throw new Error(json.message || "Image upload failed");
  }
  return json.data.url;
}

export const money = (n: number) => `$${Number(n || 0).toFixed(2)}`;
export const fmtDate = (d: any) =>
  d
    ? new Date(d).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—";
