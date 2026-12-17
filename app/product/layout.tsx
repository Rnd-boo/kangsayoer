"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-12">
      <Button
        className="flex"
        onClick={router.back}
        type="button"
        variant="link"
      >
        <ArrowLeft />
        Back to home
      </Button>
      <div className="mt-2 mb-4">
        <p className="text-center font-semibold text-xl capitalize">
          Our {pathname.slice(9)}
        </p>
      </div>
      <main className="px-0 sm:px-2 md:px-4 lg:px-6 xl:px-8 2xl:px-12">
        {children}
      </main>
      <p className="text-center mt-16  font-semibold text-lg">
        Kebutuhan Anda belum tersedia di katalog kami? Jangan ragu menghubungi
        tim Kang Sayoer untuk permintaan kebutuhanmu.
      </p>
    </div>
  );
}
