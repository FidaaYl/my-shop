// components/product/ProductDetails.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import ProductTabs from "@/components/product/ProductTabs";
import {
  FiStar,
  FiHeart,
  FiTruck,
  FiShield,
  FiZap,
  FiHeadphones,
  FiChevronLeft,
  FiShare2,
  FiPlus,
  FiMinus,
  FiCheck,
  FiEye,
  FiShoppingCart,
} from "react-icons/fi";

const StarIcon = ({ filled }) => (
  <FiStar
    className={`w-4 h-4 ${
      filled ? "text-yellow-400 fill-current" : "text-gray-500"
    }`}
  />
);

export default function ProductDetails({ product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${quantity} x ${product.name} added to cart!`);
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-500/10 to-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/products"
              className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
            >
              <FiChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Back to Products</span>
            </Link>
            <div className="flex items-center gap-4">
              <button className="p-3 hover:bg-gray-800/50 rounded-full transition-colors">
                <FiShare2 className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
              <button className="p-3 hover:bg-gray-800/50 rounded-full transition-colors relative">
                <FiHeart className="w-5 h-5 text-gray-400 hover:text-red-400" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12 relative z-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-12 flex items-center gap-2">
          <Link href="/" className="hover:text-gray-300 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/products"
            className="hover:text-gray-300 transition-colors"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-white font-medium">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 mb-20">
          {/* Product Images */}
          <div className="space-y-6">
            <div className="relative group">
              <div className="aspect-square bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <FiEye className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    i === 0
                      ? "border-white shadow-lg"
                      : "border-gray-700 hover:border-gray-500"
                  }`}
                >
                  <img
                    src={product.image_url}
                    alt="thumbnail"
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                Bestseller
              </span>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">
                In Stock
              </span>
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl xl:text-5xl font-bold leading-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {product.name}
              </h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  {[...Array(4)].map((_, i) => (
                    <StarIcon key={i} filled={true} />
                  ))}
                  <StarIcon filled={false} />
                  <span className="text-sm text-gray-400 ml-2">(4.2)</span>
                </div>
                <button className="text-sm text-gray-400 hover:text-white underline">
                  Read 12 Reviews
                </button>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-white">
                ${product.price}
              </span>
              <div className="flex flex-col">
                <span className="text-xl text-gray-500 line-through">
                  ${(parseFloat(product.price) * 1.4).toFixed(2)}
                </span>
                <span className="text-sm text-green-400 font-semibold">
                  Save 30%
                </span>
              </div>
            </div>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-400 text-lg leading-relaxed">
                {product.description}
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-xl">Choose Color</h3>
              <div className="flex items-center gap-4">
                {[
                  { color: "bg-black", name: "Midnight Black", active: true },
                  { color: "bg-gray-600", name: "Space Gray", active: false },
                  { color: "bg-blue-600", name: "Ocean Blue", active: false },
                  { color: "bg-purple-600", name: "Purple", active: false },
                ].map((option, i) => (
                  <button
                    key={i}
                    className={`w-12 h-12 rounded-full ${
                      option.color
                    } transition-all ${
                      option.active
                        ? "ring-2 ring-white ring-offset-2 ring-offset-black scale-110"
                        : "hover:scale-105"
                    }`}
                    title={option.name}
                  ></button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-xl">Quantity</h3>
                <div className="flex items-center bg-gray-900/50 rounded-xl border border-gray-700">
                  <button
                    onClick={decreaseQuantity}
                    className="p-4 hover:bg-gray-800 rounded-l-xl transition-colors"
                  >
                    <FiMinus className="w-4 h-4" />
                  </button>
                  <div className="px-6 py-4 font-semibold text-center min-w-[60px]">
                    {quantity}
                  </div>
                  <button
                    onClick={increaseQuantity}
                    className="p-4 hover:bg-gray-800 rounded-r-xl transition-colors"
                  >
                    <FiPlus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-xl">Size</h3>
                <select className="w-full p-4 bg-gray-900/50 border border-gray-700 rounded-xl text-white focus:border-gray-500 focus:outline-none">
                  <option>Medium</option>
                  <option>Small</option>
                  <option>Large</option>
                  <option>X-Large</option>
                </select>
              </div>
            </div>
            <div className="space-y-4 pt-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-5 px-8 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-2xl flex items-center justify-center gap-3"
              >
                <FiShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="w-full bg-white text-black py-5 px-8 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors">
                Buy Now
              </button>
            </div>
            <div className="flex items-center gap-6 pt-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <FiCheck className="w-4 h-4 text-green-400" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <FiShield className="w-4 h-4 text-blue-400" />
                <span>2 Year Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="bg-gray-900/30 backdrop-blur-sm rounded-3xl border border-gray-800/50 overflow-hidden mb-20">
          <ProductTabs product={product} />
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: FiShield,
              title: "Secure Checkout",
              desc: "SSL encrypted payments",
              color: "text-green-400",
              bg: "bg-green-400/10",
            },
            {
              icon: FiTruck,
              title: "Fast Delivery",
              desc: "Free shipping worldwide",
              color: "text-blue-400",
              bg: "bg-blue-400/10",
            },
            {
              icon: FiZap,
              title: "Premium Quality",
              desc: "Handpicked products",
              color: "text-yellow-400",
              bg: "bg-yellow-400/10",
            },
            {
              icon: FiHeadphones,
              title: "24/7 Support",
              desc: "Always here to help",
              color: "text-purple-400",
              bg: "bg-purple-400/10",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="text-center space-y-4 p-6 rounded-2xl bg-gray-900/20 border border-gray-800/50 hover:bg-gray-900/40 transition-colors"
            >
              <div
                className={`w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center mx-auto`}
              >
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h3 className="font-semibold text-white text-lg">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
