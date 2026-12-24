import { spices } from "@/lib/constant/products/spices.constant";
import ProductCard from "../_components/product-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rempah & Bumbu Dapur untuk Bisnis FnB di Medan",
  description:
    "Jahe, lengkuas, kunyit, ketumbar, dan rempah lengkap untuk restoran, kafe, dan katering di Medan.",
  alternates: { canonical: "/product/spices" },
};

export default function SpicesPage() {
  return (
    <>
      <h1 className="mb-4 mt-2 text-center text-xl font-semibold sm:text-2xl">
        Rempah & Bumbu
      </h1>
      <ProductCard products={spices} />
    </>
  );
}
