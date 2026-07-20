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
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F9FF]">
        <p className="text-lg text-gray-600">Memuat detail produk...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F9FF]">
        <p className="text-lg text-red-600">Terjadi error: {error}</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F9FF]">
        <p className="text-lg text-gray-500">Produk tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F9FF] px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="text-[#60A5FA] hover:underline text-sm font-medium"
        >
          ← Kembali ke Daftar Produk
        </Link>

        <div className="mt-6 bg-white border border-[#0F509A] rounded-2xl p-6 flex flex-col md:flex-row gap-8">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full md:w-80 h-80 object-cover rounded-xl"
          />

          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              {product.name}
            </h1>
            <p className="text-gray-500 mb-4">
              {product.category?.name} • {product.brand?.name}
            </p>
            <p className="text-3xl font-bold text-red-600 mb-4">
              Rp {product.price.toLocaleString("id-ID")}
            </p>
            <p className="text-gray-700 mb-1">⭐ Rating: {product.rating}</p>
            <p className="text-gray-700 mb-4">📦 Stok: {product.stock}</p>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}