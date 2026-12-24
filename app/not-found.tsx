import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-6xl font-extrabold text-primary font-heading sm:text-7xl">
        404
      </p>
      <h1 className="mt-4 text-2xl font-semibold font-heading sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 text-sm sm:text-base">
        Alamat yang Anda buka tidak tersedia atau sudah dipindahkan. Kembali ke
        beranda, atau langsung pilih kategori produk di bawah.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Kembali ke beranda
      </Link>

      <nav aria-label="Kategori produk" className="mt-8">
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {PRODUCT_CATEGORIES.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="underline underline-offset-4">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
