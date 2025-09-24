"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "../types";
import { useCart } from "../context/CartContext";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <Link href={`/products/${product.id}`}>
        <Image
          src={product.image}
          alt={product.name}
          width={300}
          height={200}
          className="rounded-lg mb-4"
        />
        <h2 className="text-lg font-semibold">{product.name}</h2>
      </Link>
      <p className="text-gray-600">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
      >
        Add to Cart
      </button>
    </div>
  );
}
