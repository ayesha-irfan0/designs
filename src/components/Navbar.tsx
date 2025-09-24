"use client";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between">
      <Link href="/" className="text-xl font-bold">
        Fashion Store
      </Link>
      <div className="flex gap-6">
        <Link href="/products">Products</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/cart">Cart ({cart.length})</Link>
      </div>
    </nav>
  );
}
