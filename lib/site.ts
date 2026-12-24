// Single source of truth for the public site URL and product routes.
// Set NEXT_PUBLIC_SITE_URL in your host (Vercel / Cloudflare) if the domain changes.
export const SITE_URL = "https://kangsayoer.com".replace(/\/$/, "");

export const PRODUCT_CATEGORIES = [
  { href: "/product/vegetables", label: "Sayuran" },
  { href: "/product/fruit", label: "Buah" },
  { href: "/product/spices", label: "Rempah" },
  { href: "/product/proteins", label: "Lauk" },
  { href: "/product/oil", label: "Minyak & Saus" },
] as const;
