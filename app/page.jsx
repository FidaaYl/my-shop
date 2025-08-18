// app/page.jsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TiltProductCard from "@/components/TiltProductCard";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

// Dummy data for sections
const categories = [
  { name: "Gadgets", icon: "📱" },
  { name: "Wearables", icon: "⌚" },
  { name: "Audio", icon: "🎧" },
  { name: "Lifestyle", icon: "🛋️" },
];

const testimonials = [
  {
    quote: "The most beautiful products I've ever seen.",
    author: "Alex Johnson",
  },
  {
    quote: "AURA's design is simply from the future. Incredible!",
    author: "Samantha Carter",
  },
  {
    quote: "Shopping here feels like an experience, not a chore.",
    author: "Michael Chen",
  },
];

export default async function HomePage() {
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* === HERO SECTION === */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 gradient-bg"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative text-center text-white p-4">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase">
              Beyond Aesthetics
            </h1>
            <p className="mt-4 text-lg md:text-2xl font-light max-w-2xl">
              Discover a curated collection where form meets function in perfect
              harmony.
            </p>
            <Link
              href="#products"
              className="mt-8 inline-block rounded-full bg-white/20 backdrop-blur-lg px-8 py-3 text-lg font-bold transition hover:bg-white/30 hover:scale-105"
            >
              Explore Now
            </Link>
          </div>
        </section>

        {/* === CATEGORIES SECTION === */}
        <section id="categories" className="py-24 bg-gray-100 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-4xl font-bold text-gray-900 dark:text-white mb-12">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.name}
                  className="group flex flex-col items-center p-8 bg-white dark:bg-gray-700 rounded-2xl shadow-sm transition hover:shadow-xl hover:-translate-y-2"
                >
                  <div className="text-6xl mb-4 transition group-hover:scale-110">
                    {cat.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                    {cat.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === FEATURED PRODUCTS SECTION === */}
        <section id="products" className="py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-4xl font-bold text-gray-900 dark:text-white mb-12">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {products?.slice(0, 3).map((product) => (
                <TiltProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* === TESTIMONIALS SECTION === */}
        <section className="py-24 bg-gray-100 dark:bg-gray-800 overflow-hidden">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-4xl font-bold text-gray-900 dark:text-white mb-12">
              What Our Customers Say
            </h2>
            <div className="flex space-x-8 animate-marquee">
              {" "}
              {/* Use our custom class */}{" "}
              {/* We duplicate the array to create a seamless loop effect */}
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-80 p-8 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm rounded-2xl shadow-lg"
                >
                  <p className="text-lg text-gray-800 dark:text-gray-200">
                    "{testimonial.quote}"
                  </p>
                  <p className="mt-4 font-bold text-right text-indigo-500">
                    - {testimonial.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
