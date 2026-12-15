import ProductCard from "../_components/product-card";

export const vegetables = [
  {
    id: 1,
    name: "Wortel",
    category: "Sayuran Akar",
    image:
      "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500&q=80",
  },
  {
    id: 2,
    name: "Kentang",
    category: "Sayuran Umbi",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&q=80",
  },
  {
    id: 3,
    name: "Brokoli",
    category: "Sayuran Hijau",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500&q=80",
  },
  {
    id: 4,
    name: "Kembang Kol",
    category: "Sayuran Bunga",
    image:
      "https://images.unsplash.com/photo-1568584711271-6c929fb49e00?w=500&q=80",
  },
  {
    id: 5,
    name: "Selada",
    category: "Sayuran Daun",
    image:
      "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=500&q=80",
  },
  {
    id: 6,
    name: "Pakcoy",
    category: "Sayuran Daun",
    image:
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500&q=80",
  },
  {
    id: 7,
    name: "Sawi Putih",
    category: "Sayuran Daun",
    image:
      "https://images.unsplash.com/photo-1582515073490-39981397c445?w=500&q=80",
  },
  {
    id: 8,
    name: "Bayam",
    category: "Sayuran Daun",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80",
  },
  {
    id: 9,
    name: "Kangkung",
    category: "Sayuran Daun",
    image:
      "https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?w=500&q=80",
  },
  {
    id: 10,
    name: "Buncis",
    category: "Sayuran Polong",
    image:
      "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=500&q=80",
  },
  {
    id: 11,
    name: "Jagung Manis",
    category: "Sayuran Biji",
    image:
      "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500&q=80",
  },
  {
    id: 12,
    name: "Tomat",
    category: "Sayuran Buah",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500&q=80",
  },
  {
    id: 13,
    name: "Timun",
    category: "Sayuran Buah",
    image:
      "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500&q=80",
  },
  {
    id: 14,
    name: "Paprika",
    category: "Sayuran Buah",
    image:
      "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500&q=80",
  },
  {
    id: 15,
    name: "Terong",
    category: "Sayuran Buah",
    image:
      "https://images.unsplash.com/photo-1654781460784-7b9a3e8e4e15?w=500&q=80",
  },
  {
    id: 16,
    name: "Daun Bawang",
    category: "Bumbu & Aromatik",
    image:
      "https://images.unsplash.com/photo-1583119022894-919a9b7f4e9c?w=500&q=80",
  },
  {
    id: 17,
    name: "Seledri",
    category: "Bumbu & Aromatik",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&q=80",
  },
  {
    id: 18,
    name: "Bawang Bombay",
    category: "Bumbu & Aromatik",
    image:
      "https://images.unsplash.com/photo-1508747703725-719777637510?w=500&q=80",
  },
  {
    id: 19,
    name: "Bawang Putih",
    category: "Bumbu & Aromatik",
    image:
      "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500&q=80",
  },
  {
    id: 20,
    name: "Cabai Merah",
    category: "Bumbu & Aromatik",
    image:
      "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500&q=80",
  },
  {
    id: 21,
    name: "Cabai Rawit",
    category: "Fresh Aromatics",
    image:
      "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500&q=80",
  },
];

export default function VegetablesPage() {
  return <ProductCard products={vegetables} />;
}
