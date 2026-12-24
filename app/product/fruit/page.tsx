import { fruits } from "@/lib/constant/products/fruit.constant";
import ProductCard from "../_components/product-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buah Segar untuk Restoran & Kafe di Medan",
  description:
    "Lemon, jeruk, mangga, alpukat, dan buah segar lainnya untuk kebutuhan bisnis kuliner Anda di Medan.",
  alternates: { canonical: "/product/fruit" },
};

export default function FruitPage() {
  return (
    <>
      <h1 className="mb-4 mt-2 text-center text-xl font-semibold sm:text-2xl">
        Buah Segar
      </h1>
      <ProductCard products={fruits} />
    </>
  );
}
