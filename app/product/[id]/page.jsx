import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import ProductTabs from "@/components/ProductTabs";
import {
  FiStar,
  FiArrowRight,
  FiHeart,
  FiTruck,
  FiShield,
  FiZap,
  FiHeadphones,
} from "react-icons/fi";

export const revalidate = 0;

const StarIcon = ({ filled }) => (
  <FiStar
    className={`w-5 h-5 ${
      filled ? "text-yellow-400 fill-current" : "text-white/50"
    }`}
  />
);

export default async function ProductDetailPage({ params: { id } }) {
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select()
    .eq("id", id)
    .single();

  if (!product) notFound();

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-violet-900/90 via-purple-900/95 to-pink-900/90 overflow-hidden">
      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-violet-400/20 to-purple-600/20 rounded-full filter blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/15 to-rose-600/25 rounded-full filter blur-3xl animate-float-delayed"></div>
      <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-r from-cyan-400/20 to-blue-600/30 rounded-full filter blur-3xl animate-float-slow"></div>
      <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-gradient-to-r from-emerald-400/15 to-teal-600/25 rounded-full filter blur-3xl animate-float-reverse"></div>

      {/* Container */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Breadcrumb */}
        <nav className="text-white/70 text-sm mb-8">
          <a href="/" className="hover:text-white/90 transition-colors">
            Home
          </a>
          <span className="mx-2">/</span>
          <a href="/products" className="hover:text-white/90 transition-colors">
            Products
          </a>
          <span className="mx-2">/</span>
          <span className="text-white/95 font-semibold">{product.name}</span>
        </nav>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-500">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-lg overflow-hidden border-2 ${
                    i === 0
                      ? "border-white/80"
                      : "border-transparent hover:border-white/50"
                  } transition-all`}
                >
                  <img
                    src={product.image_url}
                    alt="thumbnail"
                    className="w-full h-full object-cover cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6 text-white">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-2xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(4)].map((_, i) => (
                  <StarIcon key={i} filled={true} />
                ))}
                <StarIcon filled={false} />
              </div>
              <p className="text-white/70 text-sm hover:underline cursor-pointer">
                12 Reviews
              </p>
            </div>

            {/* Price */}
            <p className="text-4xl md:text-5xl font-black text-gradient-to-r from-violet-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">{`$${product.price}`}</p>

            {/* Description */}
            <div className="prose prose-sm text-white/80 max-w-none">
              <p>{product.description.substring(0, 200)}...</p>
            </div>

            {/* Color Options */}
            <div>
              <h3 className="text-white/90 font-semibold text-sm mb-2">
                Color
              </h3>
              <div className="flex items-center space-x-3">
                <button className="h-8 w-8 rounded-full bg-black border-2 border-white ring-2 ring-violet-400"></button>
                <button className="h-8 w-8 rounded-full bg-slate-400 border-2 border-white hover:ring-2 hover:ring-slate-400"></button>
                <button className="h-8 w-8 rounded-full bg-blue-600 border-2 border-white hover:ring-2 hover:ring-blue-500"></button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="flex items-center gap-4 mt-4">
              <button className="flex-1 inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-8 py-4 text-white font-bold shadow-2xl hover:scale-105 transition-transform duration-300">
                Add to Cart
              </button>
            </div>
            <div className="text-green-400 font-semibold text-sm mt-2">
              ✓ In Stock - Ships within 24 hours
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-20 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-8">
          <ProductTabs product={product} />
        </div>

        {/* Trust Section */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            {
              icon: FiShield,
              label: "Secure Shopping",
              desc: "256-bit SSL encryption",
            },
            {
              icon: FiTruck,
              label: "Fast Delivery",
              desc: "Free worldwide shipping",
            },
            {
              icon: FiHeart,
              label: "Premium Quality",
              desc: "Curated selection",
            },
            {
              icon: FiHeadphones,
              label: "24/7 Support",
              desc: "Expert assistance",
            },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center mb-2">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-bold">{item.label}</h3>
              <p className="text-white/70 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
