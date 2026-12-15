import ProductCard from "../_components/product-card";

export const oilsAndSauces = [
  // Cooking Oils
  {
    id: 1,
    name: "Minyak Goreng",
    category: "Cooking Oils",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
  },
  {
    id: 2,
    name: "Minyak Zaitun",
    category: "Cooking Oils",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
  },
  {
    id: 3,
    name: "Minyak Wijen",
    category: "Cooking Oils",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
  },
  {
    id: 4,
    name: "Minyak Kelapa",
    category: "Cooking Oils",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80",
  },
  {
    id: 5,
    name: "Minyak Canola",
    category: "Cooking Oils",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
  },

  // Table Sauces
  {
    id: 6,
    name: "Kecap Manis",
    category: "Table Sauces",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80",
  },
  {
    id: 7,
    name: "Kecap Asin",
    category: "Table Sauces",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80",
  },
  {
    id: 8,
    name: "Saus Sambal",
    category: "Table Sauces",
    image:
      "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&q=80",
  },
  {
    id: 9,
    name: "Saus Tomat",
    category: "Table Sauces",
    image:
      "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&q=80",
  },
  {
    id: 10,
    name: "Mayones",
    category: "Table Sauces",
    image:
      "https://images.unsplash.com/photo-1585325701165-351af916e581?w=500&q=80",
  },

  // Cooking Sauces
  {
    id: 11,
    name: "Saus Tiram",
    category: "Cooking Sauces",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80",
  },
  {
    id: 12,
    name: "Saus Teriyaki",
    category: "Cooking Sauces",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80",
  },
  {
    id: 13,
    name: "Saus BBQ",
    category: "Cooking Sauces",
    image:
      "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&q=80",
  },
  {
    id: 14,
    name: "Saus Worcestershire",
    category: "Cooking Sauces",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80",
  },
  {
    id: 15,
    name: "Saus Tiram Premium",
    category: "Cooking Sauces",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80",
  },

  // Vinegars & Condiments
  {
    id: 16,
    name: "Cuka Masak",
    category: "Vinegars & Condiments",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
  },
  {
    id: 17,
    name: "Cuka Apel",
    category: "Vinegars & Condiments",
    image:
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80",
  },
  {
    id: 18,
    name: "Saus Ikan",
    category: "Vinegars & Condiments",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=500&q=80",
  },
  {
    id: 19,
    name: "Mustard",
    category: "Vinegars & Condiments",
    image:
      "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&q=80",
  },
  {
    id: 20,
    name: "Saus Pesto",
    category: "Vinegars & Condiments",
    image:
      "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&q=80",
  },
];

export default function VegetablesPage() {
  return <ProductCard products={oilsAndSauces} />;
}
