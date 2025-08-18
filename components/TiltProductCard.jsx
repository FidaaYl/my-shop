// components/TiltProductCard.jsx

"use client";

// Import from the new, working library
import Tilt from 'react-parallax-tilt';
import Link from 'next/link';

export default function TiltProductCard({ product }) {
  return (
    // The Tilt component from the new library
    <Tilt
      className="rounded-2xl bg-white/30 dark:bg-gray-800/30 backdrop-blur-md shadow-2xl p-6 ring-1 ring-black/5"
      tiltMaxAngleX={15}
      tiltMaxAngleY={15}
      glareEnable={true}
      glareMaxOpacity={0.5}
      glarePosition="all"
    >
      <Link href={`/product/${product.id}`} className="block">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-48 w-full object-contain drop-shadow-xl"
        />
        <div className="mt-4 text-center">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {product.name}
          </h3>
          <p className="mt-2 text-2xl font-black text-indigo-500">
            ${product.price}
          </p>
        </div>
      </Link>
    </Tilt>
  );
}