"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";

export interface Product {
  id: number;
  title: string;
  description?: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags?: string[];
  brand?: string;
  thumbnail?: string;
  images?: string[];
}

interface ProductListProps {
  products: Product[];
}

const ProductList = ({ products }: ProductListProps) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => {
        const imageSrc =
          product.images?.[0] || product.thumbnail || "/fallback.png";

        const oldPrice = (
          product.price /
          (1 - product.discountPercentage / 100)
        ).toFixed(2);

        const roundedDiscount = Math.round(product.discountPercentage);

        return (
          <Link
            key={product.id}
           href={`/products/${product.id}`}
            className="group block overflow-hidden rounded-[12px] border border-[#d9d9d9] bg-white transition hover:shadow-md"
          >
            {/* Image area */}
            <div className="relative flex h-[245px] items-center justify-center bg-[#f3f3f3] p-6">
              <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                -{roundedDiscount}% OFF
              </span>

              <Image
                src={imageSrc}
                alt={product.title}
                width={220}
                height={220}
                className="h-[180px] w-auto object-contain transition duration-300 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-[12px] uppercase tracking-wide text-[#6b7280]">
                  {product.category}
                </p>

                {product.brand && (
                  <span className="rounded-full bg-[#eef2ff] px-2 py-[2px] text-[11px] text-[#2563eb]">
                    {product.brand}
                  </span>
                )}
              </div>

              <h2 className="min-h-[48px] text-[18px] font-semibold leading-6 text-[#111827]">
                {product.title}
              </h2>

              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-[2px]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className={
                        i < Math.round(product.rating)
                          ? "fill-[#fbbf24] text-[#fbbf24]"
                          : "text-[#d1d5db]"
                      }
                    />
                  ))}
                  <span className="ml-2 text-[13px] text-[#6b7280]">
                    ({product.rating.toFixed(2)})
                  </span>
                </div>

                <span className="rounded-full bg-[#e8f8ea] px-2 py-[3px] text-[11px] font-medium text-[#16a34a]">
                  In Stock
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-[16px] text-[#6b7280] line-through">
                  ${oldPrice}
                </span>
                <span className="text-[24px] font-bold text-[#2563eb]">
                  ${product.price}
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => e.preventDefault()}
                className="mt-4 flex h-[42px] w-full items-center justify-center gap-2 rounded-[8px] border border-[#2563eb] text-[15px] font-medium text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductList;