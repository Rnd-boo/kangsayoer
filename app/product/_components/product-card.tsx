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
              className="w-40 object-cover h-40"
            />
            <p className="text-center mt-2 font-medium">{product.name}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
