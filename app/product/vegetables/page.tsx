import { vegetables } from "@/lib/constant/products/vegetables.constant";
import ProductCard from "../_components/product-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sayuran Segar untuk Restoran & Kafe di Medan",
  description:
    "Wortel, kangkung, cabe rawit, dan sayuran segar lainnya untuk kebutuhan bisnis kuliner Anda di Medan. Pengiriman fleksibel.",
  alternates: { canonical: "/product/vegetables" },
};

export default function VegetablesPage() {
  return (
    <>
      <h1 className="mb-4 mt-2 text-center text-xl font-semibold sm:text-2xl">
        Sayuran Segar
      </h1>
      <ProductCard products={vegetables} />
    </>
  );
}
