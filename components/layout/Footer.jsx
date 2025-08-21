// components/layout/Footer.jsx
"use client";

import {
  FiMail,
  FiInstagram,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  FiArrowUp,
} from "react-icons/fi";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Note: Newsletter form functionality can be added later
  return (
    <>
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 ${
          showScrollTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <FiArrowUp className="w-5 h-5 mx-auto" />
      </button>

      <footer className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-600 to-rose-600 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative">
          <div className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="lg:col-span-1">
                <Link href="/" className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-black text-xl">M</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">MY-SHOP</h3>
                    <p className="text-gray-400 text-sm">Premium Store</p>
                  </div>
                </Link>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Crafting exceptional shopping experiences with premium
                  products and unmatched customer service since 2024.
                </p>
                <div>
                  <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                  <div className="flex space-x-3">
                    {/* Social links can remain as `a` tags as they are external */}
                    <a
                      href="#"
                      className="group p-3 bg-gray-800 hover:bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl"
                    >
                      <FiInstagram className="w-5 h-5 text-gray-400 group-hover:text-white" />
                    </a>
                    <a
                      href="#"
                      className="group p-3 bg-gray-800 hover:bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl"
                    >
                      <FiTwitter className="w-5 h-5 text-gray-400 group-hover:text-white" />
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-white font-bold mb-6 text-lg">Shop</h4>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/products"
                      className="text-gray-400 hover:text-white flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100"></span>
                      All Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products?sort=newest"
                      className="text-gray-400 hover:text-white flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100"></span>
                      New Arrivals
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-6 text-lg">Support</h4>
                <ul className="space-y-4">
                  <li>
                    <Link
                      href="/contact"
                      className="text-gray-400 hover:text-white flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100"></span>
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/shipping"
                      className="text-gray-400 hover:text-white flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100"></span>
                      Shipping Info
                    </Link>
                  </li>
                </ul>
              </div>

              {/* ... The rest of your 'Get in Touch' section ... */}
            </div>
          </div>
          <div className="border-t border-gray-800">
            <div className="container mx-auto px-4 py-8">
              <p className="text-center text-sm text-gray-400">
                © {new Date().getFullYear()} MY-SHOP. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
