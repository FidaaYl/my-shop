// components/ProductCard.jsx

import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 group-hover:shadow-lg">
        <div className="relative h-64 overflow-hidden">
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-slate-900">
            {product.name}
          </h3>
          <p className="mt-2 text-2xl font-bold text-slate-800">
            ${product.price}
          </p>

          {/* View Product button revealed on hover */}
          <div className="mt-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="inline-flex items-center justify-center w-full rounded-lg bg-lime-400 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-lime-500">
              View Product
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
