import ProductCard from "../_components/product-card";

export const spices = [
  // Fresh Aromatics
  {
    id: 3,
    name: "Jahe",
    category: "Fresh Aromatics",
    image:
      "https://images.unsplash.com/photo-1615485500704-8e990f9900f1?w=500&q=80",
  },
  {
    id: 4,
    name: "Lengkuas",
    category: "Fresh Aromatics",
    image:
      "https://images.unsplash.com/photo-1615485500834-bc10199bc727?w=500&q=80",
  },
  {
    id: 5,
    name: "Kunyit",
    category: "Fresh Aromatics",
    image:
      "https://images.unsplash.com/photo-1615485500704-8e990f9900f1?w=500&q=80",
  },
  {
    id: 7,
    name: "Kencur",
    category: "Fresh Aromatics",
    image:
      "https://images.unsplash.com/photo-1615485500704-8e990f9900f1?w=500&q=80",
  },

  // Dried Spices
  {
    id: 10,
    name: "Kayu Manis",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1603905179139-d6c7e2e5e2a8?w=500&q=80",
  },
  {
    id: 11,
    name: "Cengkeh",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1603905179139-d6c7e2e5e2a8?w=500&q=80",
  },
  {
    id: 12,
    name: "Kapulaga",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1603905179139-d6c7e2e5e2a8?w=500&q=80",
  },
  {
    id: 13,
    name: "Pala",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1603905179139-d6c7e2e5e2a8?w=500&q=80",
  },
  {
    id: 14,
    name: "Lada Hitam",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1599909533608-1f2a3a9e6e9a?w=500&q=80",
  },
  {
    id: 15,
    name: "Ketumbar",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1599909533608-1f2a3a9e6e9a?w=500&q=80",
  },
  {
    id: 16,
    name: "Jinten",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1599909533608-1f2a3a9e6e9a?w=500&q=80",
  },
  {
    id: 17,
    name: "Bunga Lawang",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1603905179139-d6c7e2e5e2a8?w=500&q=80",
  },

  // Herbs
  {
    id: 18,
    name: "Daun Salam",
    category: "Herbs",
    image:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=500&q=80",
  },
  {
    id: 19,
    name: "Daun Jeruk",
    category: "Herbs",
    image:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=500&q=80",
  },
  {
    id: 20,
    name: "Daun Pandan",
    category: "Herbs",
    image:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=500&q=80",
  },
  {
    id: 21,
    name: "Daun Kemangi",
    category: "Herbs",
    image:
      "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=500&q=80",
  },
  {
    id: 22,
    name: "Rosemary",
    category: "Herbs",
    image:
      "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=500&q=80",
  },
  {
    id: 23,
    name: "Thyme",
    category: "Herbs",
    image:
      "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=500&q=80",
  },

  // Seasonings
  {
    id: 24,
    name: "Garam",
    category: "Seasonings",
    image:
      "https://images.unsplash.com/photo-1518110925495-5fe2fda0442e?w=500&q=80",
  },
  {
    id: 25,
    name: "Gula Pasir",
    category: "Seasonings",
    image:
      "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=500&q=80",
  },
  {
    id: 26,
    name: "Gula Merah",
    category: "Seasonings",
    image:
      "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=500&q=80",
  },
  {
    id: 27,
    name: "Kaldu Bubuk",
    category: "Seasonings",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80",
  },
  {
    id: 28,
    name: "Paprika Bubuk",
    category: "Seasonings",
    image:
      "https://images.unsplash.com/photo-1599909533608-1f2a3a9e6e9a?w=500&q=80",
  },
];

export default function VegetablesPage() {
  return <ProductCard products={spices} />;
}
