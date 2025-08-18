"use client";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiInstagram,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  FiArrowUp,
} from "react-icons/fi";
import { useState, useEffect } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Newsletter subscription:", email);
    setEmail("");
  };

  return (
    <>
      {/* Scroll to Top Button */}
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
        {/* Background with gradient and patterns */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>

        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-600 to-rose-600 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative">
          {/* Newsletter Section */}
          <div className="border-b border-gray-800">
            <div className="container mx-auto px-4 py-16">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl mb-6">
                  <FiMail className="w-8 h-8 text-white" />
                </div>

                <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                  Stay in the Loop
                </h2>
                <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                  Get the latest updates on new products, exclusive offers, and
                  style trends delivered straight to your inbox.
                </p>

                <form
                  onSubmit={handleNewsletterSubmit}
                  className="max-w-md mx-auto"
                >
                  <div className="flex gap-3">
                    <div className="flex-1 relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        className="w-full px-6 py-4 bg-gray-800/80 border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all backdrop-blur-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-violet-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-purple-500/25"
                    >
                      Subscribe
                    </button>
                  </div>

                  <p className="text-xs text-gray-500 mt-4">
                    By subscribing, you agree to our Privacy Policy and Terms of
                    Service.
                  </p>
                </form>
              </div>
            </div>
          </div>

          {/* Main Footer Content */}
          <div className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {/* Brand Section */}
              <div className="lg:col-span-1">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-black text-xl">M</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">MY-SHOP</h3>
                    <p className="text-gray-400 text-sm">Premium Store</p>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed mb-6">
                  Crafting exceptional shopping experiences with premium
                  products and unmatched customer service since 2024.
                </p>

                {/* Social Media */}
                <div>
                  <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                  <div className="flex space-x-3">
                    {[
                      {
                        icon: FiInstagram,
                        href: "#",
                        color: "from-pink-500 to-rose-500",
                      },
                      {
                        icon: FiTwitter,
                        href: "#",
                        color: "from-blue-400 to-blue-600",
                      },
                      {
                        icon: FiFacebook,
                        href: "#",
                        color: "from-blue-600 to-blue-800",
                      },
                      {
                        icon: FiLinkedin,
                        href: "#",
                        color: "from-blue-700 to-blue-900",
                      },
                    ].map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className={`group p-3 bg-gray-800 hover:bg-gradient-to-r hover:${social.color} rounded-xl transition-all duration-300 hover:scale-110`}
                      >
                        <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-white font-bold mb-6 text-lg">Shop</h4>
                <ul className="space-y-4">
                  {[
                    "All Products",
                    "New Arrivals",
                    "Best Sellers",
                    "Sale Items",
                    "Gift Cards",
                  ].map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="text-white font-bold mb-6 text-lg">Support</h4>
                <ul className="space-y-4">
                  {[
                    "Help Center",
                    "Contact Us",
                    "Shipping Info",
                    "Returns",
                    "Size Guide",
                  ].map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-white font-bold mb-6 text-lg">
                  Get in Touch
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 group">
                    <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-purple-600 transition-colors">
                      <FiMapPin className="w-4 h-4 text-gray-400 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">
                        123 Commerce Street
                        <br />
                        New York, NY 10001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 group">
                    <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-purple-600 transition-colors">
                      <FiPhone className="w-4 h-4 text-gray-400 group-hover:text-white" />
                    </div>
                    <a
                      href="tel:+1234567890"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      +1 (234) 567-8900
                    </a>
                  </div>

                  <div className="flex items-center space-x-3 group">
                    <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-purple-600 transition-colors">
                      <FiMail className="w-4 h-4 text-gray-400 group-hover:text-white" />
                    </div>
                    <a
                      href="mailto:hello@myshop.com"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      hello@myshop.com
                    </a>
                  </div>

                  {/* Trust Badges */}
                  <div className="pt-6">
                    <h5 className="text-white font-semibold mb-3">We Accept</h5>
                    <div className="flex space-x-2">
                      {["VISA", "MC", "AMEX", "PP"].map((card, index) => (
                        <div
                          key={index}
                          className="px-3 py-2 bg-gray-800 rounded-lg text-xs font-bold text-gray-400"
                        >
                          {card}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800">
            <div className="container mx-auto px-4 py-8">
              <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                <div className="flex items-center space-x-6 text-sm text-gray-400">
                  <span>
                    © {new Date().getFullYear()} MY-SHOP. All rights reserved.
                  </span>
                </div>

                <div className="flex items-center space-x-6 text-sm">
                  {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                    (link, index) => (
                      <a
                        key={index}
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors duration-300"
                      >
                        {link}
                      </a>
                    )
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Secured by</span>
                  <div className="px-3 py-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-xs font-bold rounded-full">
                    SSL
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
