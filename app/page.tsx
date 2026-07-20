"use client";

import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  rating: number;
  imageUrl: string;
  discountPercentage: number;
  category: {
    id: string;
    name: string;
  };
  brand: {
    id: string;
    name: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("https://sistech-ecommerce-api.leficullen.xyz/api/products");
        const result = await response.json();
        setProducts(result.data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    async function fetchCategories() {
      try {
        const response = await fetch("https://sistech-ecommerce-api.leficullen.xyz/api/categories");
        const result = await response.json();
        setCategories(result.data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
    fetchCategories();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === "" || product.category.name === selectedCategory;
    return matchSearch && matchCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center  bg-[#F4F9FF]">
        <p className="text-lg text-gray-600">Memuat produk...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center  bg-[#F4F9FF]">
        <p className="text-lg text-red-600">Terjadi error: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen  bg-[#F4F9FF]">
      {/* Header */}
      <header className="sticky top-0  bg-[#F4F9FF] border-b border-blue-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-[#60A5FA]">Welcome to BluMart!</h1>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Cari produk disini..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[#0F509A] text-sm text-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#0F509A]"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[#0F509A] text-sm text-[#60A5FA] focus:outline-none focus:ring-2 focus:ring-[#0F509A]"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Product Grid */}
      <main className="p-6">
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-400 mt-12">Produk tidak ditemukan</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}