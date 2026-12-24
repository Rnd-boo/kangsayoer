import { proteins } from "@/lib/constant/products/protein.constant";
import ProductCard from "../_components/product-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lauk & Protein Segar untuk Restoran di Medan",
  description:
    "Telur, ayam, daging, ikan, tempe, dan lauk segar lainnya untuk kebutuhan operasional bisnis kuliner Anda di Medan.",
  alternates: { canonical: "/product/proteins" },
};

export default function ProteinsPage() {
  return (
    <>
      <h1 className="mb-4 mt-2 text-center text-xl font-semibold sm:text-2xl">
        Lauk & Protein
      </h1>
      <ProductCard products={proteins} />
    </>
  );
}
