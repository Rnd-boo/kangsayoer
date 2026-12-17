import ProductCard from "../_components/product-card";

export const proteins = [
  {
    id: 1,
    name: "Telur Ayam",
    category: "Eggs",
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500&q=80",
  },
  {
    id: 2,
    name: "Telur Bebek",
    category: "Eggs",
    image:
      "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=500&q=80",
  },
  {
    id: 3,
    name: "Dada Ayam",
    category: "Poultry",
    image:
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500&q=80",
  },
  {
    id: 4,
    name: "Paha Ayam",
    category: "Poultry",
    image:
      "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500&q=80",
  },
  {
    id: 5,
    name: "Sayap Ayam",
    category: "Poultry",
    image:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80",
  },
  {
    id: 6,
    name: "Daging Sapi",
    category: "Beef",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500&q=80",
  },
  {
    id: 7,
    name: "Daging Giling",
    category: "Beef",
    image: "/assets/giling.jpeg",
  },
  {
    id: 8,
    name: "Iga Sapi",
    category: "Beef",
    image: "/assets/iga.jpeg",
  },
  {
    id: 9,
    name: "Daging Kambing",
    category: "Lamb",
    image:
      "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=500&q=80",
  },
  {
    id: 10,
    name: "Ikan Salmon",
    category: "Seafood",
    image: "/assets/salmon.jpeg",
  },
  {
    id: 11,
    name: "Ikan Tuna",
    category: "Seafood",
    image: "/assets/tuna.jpeg",
  },
  {
    id: 12,
    name: "Ikan Dori",
    category: "Seafood",
    image:
      "https://images.unsplash.com/photo-1773739685848-a46fb41ae4f0?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 13,
    name: "Udang",
    category: "Seafood",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80",
  },
  {
    id: 14,
    name: "Cumi-Cumi",
    category: "Seafood",
    image:
      "https://images.unsplash.com/photo-1762508338570-bfbbac03bec4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 15,
    name: "Kepiting",
    category: "Seafood",
    image:
      "https://images.unsplash.com/photo-1573699209155-e1364b8746a5?q=80&w=1335&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 16,
    name: "Tahu",
    category: "Plant-Based",
    image:
      "https://images.unsplash.com/photo-1661349008073-136bed6e6788?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 17,
    name: "Tempe",
    category: "Plant-Based",
    image: "/assets/tempe.jpeg",
  },
  {
    id: 18,
    name: "Sosis",
    category: "Processed Meat",
    image:
      "https://images.unsplash.com/photo-1585325701165-351af916e581?w=500&q=80",
  },
  {
    id: 19,
    name: "Bacon",
    category: "Processed Meat",
    image:
      "https://images.unsplash.com/photo-1587316925366-326c1ca7b29e?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    id: 20,
    name: "Bakso",
    category: "Processed Meat",
    image:
      "https://images.unsplash.com/photo-1779939855594-5fae616d0481?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

export default function VegetablesPage() {
  return <ProductCard products={proteins} />;
}
