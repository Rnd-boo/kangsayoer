import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

type Product = { image: string; name: string };

export default function ProductCard({ products }: { products: Product[] }) {
  return (
    <div className="flex flex-wrap gap-2 gap-y-6 justify-center">
      {products.map((product: Product) => (
        <Card key={product.name}>
          <CardContent>
            <Image
              alt="Product image"
              src={product.image}
              height={400}
              width={400}
              className="h-20 w-20 object-cover sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-32 lg:w-32 xl:h-36 xl:w-36 2xl:h-40 2xl:w-40"
            />
            <p className="text-center mt-2 font-medium">{product.name}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
