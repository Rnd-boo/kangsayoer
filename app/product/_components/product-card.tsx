"use client";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

type Product = { image: string; name: string };

export default function ProductCard({ products }: { products: Product[] }) {
  return (
    <div className="flex flex-wrap gap-2 gap-y-6 justify-center">
      {products.map((product: Product) => (
        <Card key={product.name} className="h-48 w-36 sm:w-40">
          <CardContent className="flex min-h-0 flex-1 flex-col items-center">
            <Image
              alt={product.name}
              src={product.image}
              height={400}
              width={400}
              sizes="96px"
              draggable={false}
              className="size-20 shrink-0 rounded-sm object-cover shadow-xl/20 shadow-primary sm:size-24"
            />
            <p className="mt-2 flex min-h-0 w-full flex-1 items-center justify-center overflow-y-auto break-words text-center font-medium [overflow-wrap:anywhere]">
              {product.name}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
