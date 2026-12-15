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
    <div className="px-12">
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
      <main className="px-20">{children}</main>
    </div>
  );
}
