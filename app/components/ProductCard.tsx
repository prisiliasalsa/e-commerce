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
    <Link href={`/products/${product.id}`}>
      <div className="bg-white border border-[#0F509A] rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-44 object-cover rounded-lg mb-2"
        />
        <p className="font-semibold text-sm text-gray-800 mb-1 line-clamp-2">
          {product.name}
        </p>
        <p className="font-bold text-base text-red-600 mb-1">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <p className="text-xs text-gray-500">⭐ {product.rating}</p>
      </div>
    </Link>
  );
}