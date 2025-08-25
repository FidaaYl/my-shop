// app/about/page.jsx
"use client";

import { FiAward, FiHeart, FiStar, FiTruck } from "react-icons/fi";

export default function AboutPage() {
  return (
    <section className="relative py-32 bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 overflow-hidden">
      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-violet-400/20 to-purple-600/20 rounded-full filter blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/15 to-rose-600/25 rounded-full filter blur-3xl animate-float-delayed"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white mb-4 leading-tight">
            <span className="block text-transparent bg-gradient-to-r from-violet-600 via-purple-600 via-pink-600 to-rose-600 bg-clip-text animate-gradient-xy bg-[length:400%_400%]">
              About Us
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We are committed to providing premium products that elevate your
            lifestyle and inspire your journey.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center mb-20">
          {[
            { icon: FiHeart, number: "50K+", label: "Happy Customers" },
            { icon: FiStar, number: "1000+", label: "Premium Products" },
            { icon: FiAward, number: "5", label: "Years of Excellence" },
            { icon: FiTruck, number: "24/7", label: "Fast Delivery" },
          ].map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-black text-white mb-1">
                {stat.number}
              </h3>
              <p className="text-white/70 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-xl md:text-2xl text-white/90">
            Founded with a passion for quality and style, our brand delivers
            thoughtfully curated products to customers worldwide.
          </p>
          <p className="text-lg text-white/70">
            Our mission is to combine aesthetics with functionality, creating a
            seamless experience for everyone who interacts with our brand.
          </p>
        </div>
      </div>
    </section>
  );
}
