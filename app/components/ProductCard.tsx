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
    <Link
      href={`/products/${product.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        style={{
          border: "1px solid #e5e5e5",
          borderRadius: "12px",
          padding: "12px",
          cursor: "pointer",
          transition: "box-shadow 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
        }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{
            width: "100%",
            height: "180px",
            objectFit: "cover",
            borderRadius: "8px",
            marginBottom: "8px",
          }}
        />
        <p style={{ fontWeight: 600, fontSize: "14px", marginBottom: "4px" }}>
          {product.name}
        </p>
        <p style={{ fontWeight: 700, fontSize: "16px", color: "#e11d48", marginBottom: "4px" }}>
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <p style={{ fontSize: "13px", color: "#666" }}>⭐ {product.rating}</p>
      </div>
    </Link>
  );
}