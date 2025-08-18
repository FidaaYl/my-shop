// app/product/[id]/page.jsx

import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import ProductTabs from "@/components/ProductTabs"; // Import our new component

export const revalidate = 0;

const StarIcon = ({ filled }) => (
  <svg
    className={`w-5 h-5 ${filled ? "text-yellow-400" : "text-gray-300"}`}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
  </svg>
);

export default async function ProductDetailPage({ params }) {
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select()
    .eq("id", params.id)
    .single();

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:py-16">
        {/* Breadcrumbs */}
        <nav className="text-sm mb-8">
          <a href="/" className="text-gray-500 hover:text-gray-700">
            Home
          </a>
          <span className="mx-2 text-gray-400">/</span>
          <a href="/" className="text-gray-500 hover:text-gray-700">
            Products
          </a>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-800">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden shadow-lg">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {/* Thumbnail images */}
              <div className="aspect-square rounded-lg overflow-hidden border-2 border-indigo-500">
                <img
                  src={product.image_url}
                  alt="thumbnail"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden border border-gray-200 hover:border-indigo-500">
                <img
                  src={product.image_url}
                  alt="thumbnail"
                  className="w-full h-full object-cover opacity-60"
                />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden border border-gray-200 hover:border-indigo-500">
                <img
                  src={product.image_url}
                  alt="thumbnail"
                  className="w-full h-full object-cover opacity-60"
                />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden border border-gray-200 hover:border-indigo-500">
                <img
                  src={product.image_url}
                  alt="thumbnail"
                  className="w-full h-full object-cover opacity-60"
                />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
              {product.name}
            </h1>

            <div className="flex items-center">
              <div className="flex items-center">
                {[...Array(4)].map((_, i) => (
                  <StarIcon key={i} filled={true} />
                ))}
                <StarIcon filled={false} />
              </div>
              <p className="ml-3 text-sm text-gray-600 hover:underline cursor-pointer">
                12 Reviews
              </p>
            </div>

            <p className="text-3xl font-bold text-indigo-600">
              ${product.price}
            </p>

            <div className="prose prose-sm text-gray-600">
              <p>{product.description.substring(0, 150)}...</p>
            </div>

            {/* Color Options */}
            <div>
              <h3 className="text-sm font-medium text-gray-900">Color</h3>
              <div className="flex items-center space-x-3 mt-2">
                <button className="h-8 w-8 rounded-full bg-black border-2 border-white ring-2 ring-indigo-500"></button>
                <button className="h-8 w-8 rounded-full bg-gray-400 border-2 border-white hover:ring-2 hover:ring-gray-400"></button>
                <button className="h-8 w-8 rounded-full bg-blue-600 border-2 border-white hover:ring-2 hover:ring-blue-500"></button>
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button className="p-2 m-1 rounded-md hover:bg-gray-100">
                  -
                </button>
                <input
                  type="text"
                  defaultValue="1"
                  className="w-12 text-center border-transparent focus:border-transparent focus:ring-0"
                />
                <button className="p-2 m-1 rounded-md hover:bg-gray-100">
                  +
                </button>
              </div>
              <button className="flex-1 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-700 transition-transform duration-200 hover:scale-105">
                Add to Cart
              </button>
            </div>
            <div className="text-sm text-green-600 font-semibold">
              ✓ In Stock - Ships within 24 hours
            </div>
          </div>
        </div>

        {/* Tab Section */}
        <div className="mt-16">
          <ProductTabs product={product} />
        </div>
      </div>
    </div>
  );
}
