import ProductCard from "../_components/product-card";

export const fruits = [
  // Buah Citrus
  {
    id: 1,
    name: "Lemon",
    category: "Buah Citrus",
    image:
      "https://images.unsplash.com/photo-1590502593747-42a996133562?w=500&q=80",
  },
  {
    id: 2,
    name: "Jeruk Nipis",
    category: "Buah Citrus",
    image:
      "https://images.unsplash.com/photo-1588514206464-214a4d63ed18?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 3,
    name: "Jeruk",
    category: "Buah Citrus",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?w=500&q=80",
  },

  // Buah Tropis
  {
    id: 5,
    name: "Nanas",
    category: "Buah Tropis",
    image:
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=500&q=80",
  },
  {
    id: 6,
    name: "Mangga",
    category: "Buah Tropis",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&q=80",
  },
  {
    id: 7,
    name: "Pisang",
    category: "Buah Tropis",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&q=80",
  },
  {
    id: 8,
    name: "Alpukat",
    category: "Buah Tropis",
    image:
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&q=80",
  },
  {
    id: 9,
    name: "Pepaya",
    category: "Buah Tropis",
    image:
      "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=500&q=80",
  },
  {
    id: 10,
    name: "Kelapa",
    category: "Buah Tropis",
    image:
      "https://images.unsplash.com/photo-1560769680-ba2f3767c785?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 11,
    name: "Markisa",
    category: "Buah Tropis",
    image:
      "https://images.unsplash.com/photo-1604495772376-9657f0035eb5?w=500&q=80",
  },

  // Buah Beri
  {
    id: 12,
    name: "Stroberi",
    category: "Buah Beri",
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500&q=80",
  },
  {
    id: 13,
    name: "Blueberry",
    category: "Buah Beri",
    image:
      "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=500&q=80",
  },
  // Buah Segar
  {
    id: 16,
    name: "Semangka",
    category: "Buah Segar",
    image:
      "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=500&q=80",
  },
  {
    id: 17,
    name: "Apel",
    category: "Buah Segar",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&q=80",
  },
  {
    id: 18,
    name: "Anggur",
    category: "Buah Segar",
    image:
      "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500&q=80",
  },
  {
    id: 19,
    name: "Buah Naga",
    category: "Buah Segar",
    image:
      "https://images.unsplash.com/photo-1527325678964-54921661f888?w=500&q=80",
  },
  {
    id: 20,
    name: "Kiwi",
    category: "Buah Segar",
    image:
      "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=500&q=80",
  },
  {
    id: 21,
    name: "Melon",
    category: "Buah Segar",
    image:
      "https://images.unsplash.com/photo-1571575173700-afb9492e6a50?w=500&q=80",
  },
];

export default function VegetablesPage() {
  return <ProductCard products={fruits} />;
}
