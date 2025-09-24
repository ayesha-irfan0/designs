import React from "react";
import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to Fashion Store</h1>
      <p className="text-lg text-gray-600 mb-6">
        Explore our luxury pret, unstitched, bridal, and accessories collections.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Image
          src="/images/luxury-pret-1.jpg"
          alt="Luxury Pret"
          width={600}
          height={400}
          className="rounded-lg shadow"
        />
        <Image
          src="/images/bridal-1.jpg"
          alt="Bridal"
          width={600}
          height={400}
          className="rounded-lg shadow"
        />
      </div>
    </section>
  );
}
