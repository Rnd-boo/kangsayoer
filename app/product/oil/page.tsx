import ProductCard from "../_components/product-card";

export const oilsAndSauces = [
  // Cooking Oils
  {
    id: 1,
    name: "Minyak",
    category: "Cooking Oils",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
  },

  // Table Sauces
  {
    id: 6,
    name: "Kecap Manis",
    category: "Table Sauces",
    image: "/kecapmanis.jpg",
  },
  {
    id: 7,
    name: "Kecap Asin",
    category: "Table Sauces",
    image: "/kecapasin.jpg",
  },
  {
    id: 8,
    name: "Saus Sambal / Tomat",
    category: "Table Sauces",
    image: "/saus.jpg",
  },

  {
    id: 10,
    name: "Mayones",
    category: "Table Sauces",
    image:
      "https://images.unsplash.com/photo-1758700835219-0422fdc4dd54?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },

  // Cooking Sauces
  {
    id: 11,
    name: "Saus Tiram",
    category: "Cooking Sauces",
    image: "/112827468.avif",
  },
  {
    id: 12,
    name: "Saus Teriyaki",
    category: "Cooking Sauces",
    image: "/assets/teriyaki.webp",
  },
  {
    id: 13,
    name: "Saus BBQ",
    category: "Cooking Sauces",
    image:
      "https://images.unsplash.com/photo-1582998488406-08750eeb6d7b?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 14,
    name: "Saus Worcestershire",
    category: "Cooking Sauces",
    image:
      "https://images.unsplash.com/photo-1662523978645-8c0bfb15f2f8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },

  // Vinegars & Condiments
  {
    id: 16,
    name: "Cuka Masak",
    category: "Vinegars & Condiments",
    image: "/assets/cuka.jpg",
  },
  {
    id: 17,
    name: "Cuka Apel",
    category: "Vinegars & Condiments",
    image:
      "https://images.unsplash.com/photo-1628268909461-ec1eec52a74e?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

export default function VegetablesPage() {
  return <ProductCard products={oilsAndSauces} />;
}
