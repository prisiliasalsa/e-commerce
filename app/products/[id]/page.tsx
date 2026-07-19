"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  rating: number;
  imageUrl: string;
  category: { name: string };
  brand: { name: string };
}

export default function ProductDetail() {
  const params = useParams();
  const id = params.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProductDetail() {
      try {
        const response = await fetch(
          `https://sistech-ecommerce-api.leficullen.xyz/api/products/${id}`
        );
        const result = await response.json();
        setProduct(result.data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProductDetail();
  }, [id]);

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Memuat detail produk...</div>;
  }

  if (error) {
    return <div style={{ padding: "40px", textAlign: "center", color: "red" }}>Terjadi error: {error}</div>;
  }

  if (!product) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Produk tidak ditemukan</div>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ color: "#2563eb", textDecoration: "none" }}>
        ← Kembali ke Daftar Produk
      </Link>

      <div
        style={{
          display: "flex",
          gap: "32px",
          marginTop: "24px",
          flexWrap: "wrap",
        }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: "320px", borderRadius: "12px", objectFit: "cover" }}
        />

        <div style={{ flex: 1, minWidth: "250px" }}>
          <h1 style={{ fontSize: "26px", marginBottom: "8px" }}>{product.name}</h1>
          <p style={{ color: "#666", marginBottom: "12px" }}>
            {product.category?.name} • {product.brand?.name}
          </p>
          <p style={{ fontSize: "28px", fontWeight: 700, color: "#e11d48", marginBottom: "12px" }}>
            Rp {product.price.toLocaleString("id-ID")}
          </p>
          <p style={{ marginBottom: "4px" }}>⭐ Rating: {product.rating}</p>
          <p style={{ marginBottom: "16px" }}>📦 Stok: {product.stock}</p>
          <p style={{ lineHeight: 1.6, color: "#333" }}>{product.description}</p>
        </div>
      </div>
    </div>
  );
}