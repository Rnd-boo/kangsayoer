import { buttonVariants } from "@/components/ui/button";
import { WA_LINK } from "@/lib/constant/constant";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import Link from "next/link";
import { cn } from "cn";

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="px-4 sm:px-6 md:px-8 lg:px-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1 py-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4" />
        Kembali ke beranda
      </Link>

      <main className="px-0 sm:px-2 md:px-4 lg:px-6 xl:px-8 2xl:px-12">
        {children}
      </main>
      <p className="text-center mt-16  font-semibold text-lg ">
        Kebutuhan Anda belum tersedia di katalog kami?{" "}
        <Link
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-4 gap-2 rounded-full px-3 hover:gap-4",
          )}
        >
          <FaWhatsapp /> <ArrowRight />
        </Link>
        <br />
        Jangan ragu menghubungi tim Kang Sayoer untuk permintaan kebutuhanmu.
      </p>
    </div>
  );
}
