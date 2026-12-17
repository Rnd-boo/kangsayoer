import ProductCard from "../_components/product-card";

export const spices = [
  // Fresh Aromatics
  {
    id: 3,
    name: "Jahe",
    category: "Fresh Aromatics",
    image:
      "https://images.unsplash.com/photo-1630623093145-f606591c2546?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 4,
    name: "Lengkuas",
    category: "Fresh Aromatics",
    image: "/assets/lengkuas.jpeg",
  },
  {
    id: 5,
    name: "Kunyit",
    category: "Fresh Aromatics",
    image: "/assets/kunyit.jpeg",
  },
  {
    id: 7,
    name: "Kencur",
    category: "Fresh Aromatics",
    image: "/assets/kencur.jpeg",
  },

  // Dried Spices
  {
    id: 10,
    name: "Kayu Manis",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1758657996518-e67bd328854e?q=80&w=1467&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 11,
    name: "Cengkeh",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1701191310584-3f319e0e6c59?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 13,
    name: "Pala",
    category: "Dried Spices",
    image: "/assets/pala.jpeg",
  },
  {
    id: 14,
    name: "Lada Hitam",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1655662844262-7bb61527c0d8?q=80&w=1254&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 15,
    name: "Ketumbar",
    category: "Dried Spices",
    image: "/assets/ketumbar.jpeg",
  },
  {
    id: 16,
    name: "Jinten",
    category: "Dried Spices",
    image: "/assets/jinten.jpeg",
  },
  {
    id: 17,
    name: "Bunga Lawang",
    category: "Dried Spices",
    image:
      "https://images.unsplash.com/photo-1642255485146-bc28a517dcfb?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },

  // Herbs
  {
    id: 18,
    name: "Daun Salam",
    category: "Herbs",
    image: "/assets/daunSalam.jpeg",
  },
  {
    id: 19,
    name: "Daun Jeruk",
    category: "Herbs",
    image: "/assets/daunJeruk.jpeg",
  },
  {
    id: 20,
    name: "Daun Pandan",
    category: "Herbs",
    image: "/assets/pandan.jpeg",
  },
  {
    id: 21,
    name: "Daun Kemangi",
    category: "Herbs",
    image: "/assets/kemangi.jpeg",
  },
  {
    id: 22,
    name: "Rosemary",
    category: "Herbs",
    image:
      "https://images.unsplash.com/photo-1650964336695-448cc983e700?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 23,
    name: "Thyme",
    category: "Herbs",
    image: "/assets/thyme.jpeg",
  },

  // Seasonings
  {
    id: 24,
    name: "Garam",
    category: "Seasonings",
    image:
      "https://images.unsplash.com/photo-1646722670581-974d084e0ec0?q=80&w=1477&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 25,
    name: "Gula Pasir",
    category: "Seasonings",
    image:
      "https://images.unsplash.com/photo-1673791031202-ebc0eea03bf2?q=80&w=1473&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 26,
    name: "Gula Merah",
    category: "Seasonings",
    image: "/assets/gulaMerah.jpeg",
  },
  {
    id: 27,
    name: "Kaldu Bubuk",
    category: "Seasonings",
    image: "/assets/kalduBubuk.jpeg",
  },
  {
    id: 28,
    name: "Paprika Bubuk",
    category: "Seasonings",
    image: "/assets/paprikaBubuk.jpeg",
  },
];

export default function VegetablesPage() {
  return <ProductCard products={spices} />;
}
