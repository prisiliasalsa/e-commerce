import Link from "next/link";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  rating: number;
  discountPercentage: number;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="h-full">
      <div className="h-full flex flex-col bg-white border border-[#0F509A] rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <div className="w-full h-44 bg-gray-50 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        <p className="font-semibold text-sm text-gray-800 mb-1 line-clamp-2">
          {product.name}
        </p>

        <div className="mt-auto">
          <p className="font-bold text-base text-red-600 mb-1">
            Rp {product.price.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-gray-500">⭐ {product.rating}</p>
        </div>
      </div>
    </Link>
  );
}