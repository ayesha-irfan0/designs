import React from "react";
import { notFound } from "next/navigation";
import products from "../../../data/products";
import { Product } from "../../../types";
import { useCart } from "../../../context/CartContext";
import Image from "next/image";

type Props = {
  params: { id: string };
};

export default function ProductDetail({ params }: Props) {
  const product: Product | undefined = products.find(
    (p) => p.id === params.id
  );

  if (!product) return notFound();

  const { addToCart } = useCart();

  return (
    <div className="max-w-2xl mx-auto text-center">
      <Image
        src={product.image}
        alt={product.name}
        width={500}
        height={400}
        className="rounded-lg mb-6"
      />
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <p className="text-lg font-semibold mb-6">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
      >
        Add to Cart
      </button>
    </div>
  );
}
