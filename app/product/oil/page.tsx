import { oilsAndSauces } from "@/lib/constant/products/oil.constant";
import ProductCard from "../_components/product-card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Minyak, Kecap & Saus untuk Bisnis FnB di Medan",
  description:
    "Minyak goreng, kecap, saus, cuka, dan bumbu olahan untuk restoran, kafe, dan katering di Medan.",
  alternates: { canonical: "/product/oil" },
};

export default function OilPage() {
  return (
    <>
      <h1 className="mb-4 mt-2 text-center text-xl font-semibold sm:text-2xl">
        Minyak, Kecap & Saus
      </h1>
      <ProductCard products={oilsAndSauces} />
    </>
  );
}
