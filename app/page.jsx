import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import TiltProductCard from "@/components/TiltProductCard";
import {
  FiArrowDown,
  FiStar,
  FiShield,
  FiTruck,
  FiHeadphones,
  FiArrowRight,
  FiPlay,
  FiAward,
  FiZap,
  FiHeart,
} from "react-icons/fi";

async function getFeaturedProducts() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select("*").limit(8);

  if (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
  return data;
}

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/90 via-purple-900/95 to-pink-900/90"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/20 via-transparent to-rose-900/30"></div>

          {/* Fixed SVG background (escaped quotes) */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M0 0h80v80H0z'/%3E%3Cpath d='M20 20h40v40H20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-violet-400/40 to-purple-600/30 rounded-full filter blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/30 to-rose-600/40 rounded-full filter blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-gradient-to-r from-cyan-400/20 to-blue-600/30 rounded-full filter blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-gradient-to-r from-emerald-400/15 to-teal-600/25 rounded-full filter blur-3xl animate-float-reverse"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="inline-flex items-center mt-10 gap-3 px-8 py-4 bg-white/15 backdrop-blur-2xl border border-white/30 rounded-full text-white/95 font-semibold text-sm mb-10 hover:bg-white/25 transition-all duration-500 shadow-2xl hover:shadow-white/20 group">
            <div className="relative">
              <FiAward className="w-5 h-5" />
              <div className="absolute -inset-1 bg-white/50 rounded-full animate-ping opacity-30"></div>
            </div>
            <span>Trusted by 50,000+ customers worldwide</span>
            <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] font-black tracking-tighter mb-10 leading-[0.8]">
            <span className="block text-white drop-shadow-2xl mb-4 animate-slide-down">
              Beyond
            </span>
            <span className="block text-transparent bg-gradient-to-r from-violet-300 via-pink-300 via-rose-300 to-amber-300 bg-clip-text animate-gradient-xy bg-[length:400%_400%] h-42 w-254">
              Aesthetics
            </span>
          </h1>

          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-white/90 mb-6">
              Discover a curated collection where{" "}
              <span className="text-violet-300 font-medium">
                innovation meets elegance
              </span>
            </p>
            <p className="text-lg md:text-xl text-white/70 font-light">
              Premium products that redefine your lifestyle and inspire your
              journey.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-20">
            <Link
              href="#featured-products"
              className="group relative px-10 py-5 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white font-bold text-lg rounded-3xl transition-all duration-500 hover:from-violet-500 hover:to-pink-500 hover:scale-110 shadow-2xl hover:shadow-violet-500/50 flex items-center gap-4 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative z-10">Explore Collection</span>
              <FiArrowDown className="w-6 h-6 group-hover:animate-bounce relative z-10" />
              <div className="absolute -inset-2 bg-gradient-to-r from-violet-600 to-pink-600 rounded-3xl opacity-0 group-hover:opacity-75 blur-2xl transition-all duration-500 -z-10"></div>
            </Link>

            <button className="group flex items-center gap-4 px-10 py-5 bg-white/15 backdrop-blur-2xl border border-white/30 text-white font-bold text-lg rounded-3xl hover:bg-white/25 transition-all duration-500 hover:scale-105 shadow-xl">
              <div className="relative w-14 h-14 bg-white/25 rounded-full flex items-center justify-center group-hover:bg-white/40 transition-all duration-300">
                <FiPlay className="w-6 h-6 ml-1" />
                <div className="absolute inset-0 rounded-full border-2 border-white/30 group-hover:border-white/50 animate-pulse"></div>
              </div>
              <span>Watch Story</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl mx-auto mb-10">
            {[
              { number: "50K+", label: "Happy Customers", icon: FiHeart },
              { number: "1000+", label: "Premium Products", icon: FiStar },
              { number: "4.9", label: "Average Rating", icon: FiZap },
              { number: "24/7", label: "Support", icon: FiHeadphones },
            ].map((stat, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-white/80 group-hover:text-violet-300" />
                </div>
                <div className="text-4xl md:text-5xl font-black text-white mb-3 group-hover:text-violet-300 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-white/70 font-semibold text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-10 h-16 border-3 border-white/40 rounded-full flex justify-center p-2 backdrop-blur-sm">
            <div className="w-2 h-4 bg-white/60 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>
      {/* Trust Bar
      <section className="py-20 bg-white/60 dark:bg-gray-900/60 backdrop-blur-2xl border-y border-gray-200/60 dark:border-gray-800/60">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-16">
            {[
              {
                icon: FiShield,
                title: "Secure Shopping",
                desc: "256-bit SSL encryption",
                color: "from-green-500 to-emerald-600",
              },
              {
                icon: FiTruck,
                title: "Fast Delivery",
                desc: "Free shipping worldwide",
                color: "from-blue-500 to-cyan-600",
              },
              {
                icon: FiStar,
                title: "Premium Quality",
                desc: "Curated selection",
                color: "from-amber-500 to-orange-600",
              },
              {
                icon: FiHeadphones,
                title: "24/7 Support",
                desc: "Expert assistance",
                color: "from-violet-500 to-purple-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-5 group cursor-pointer"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-3xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-black text-xl text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section className="relative py-32 bg-gradient-to-br from-violet-100 via-pink-100 to-rose-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-gradient-to-r from-violet-400/30 to-purple-600/30 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-pink-400/25 to-rose-600/30 rounded-full filter blur-3xl animate-float-delayed"></div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          {/* Categories */}
          <h2 className="text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">
            Explore Our Categories
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-14 max-w-2xl mx-auto">
            Hand-picked categories to guide your journey through our collection.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-24">
            {[
              {
                name: "Electronics",
                gradient: "from-blue-500 via-cyan-500 to-teal-500",
              },
              {
                name: "Fashion",
                gradient: "from-pink-500 via-rose-500 to-red-500",
              },
              {
                name: "Home",
                gradient: "from-green-500 via-emerald-500 to-lime-500",
              },
              {
                name: "Beauty",
                gradient: "from-purple-500 via-fuchsia-500 to-pink-500",
              },
            ].map((cat, index) => (
              <div
                key={index}
                className="group bg-white/70 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/40 dark:border-gray-700/40 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
              >
                <div
                  className={`h-36 w-full bg-gradient-to-br ${cat.gradient} rounded-2xl mb-6 flex items-center justify-center text-white font-extrabold text-2xl group-hover:scale-105 transition-transform`}
                >
                  {cat.name}
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Explore the best products in{" "}
                  <span className="font-semibold">{cat.name}</span>.
                </p>
              </div>
            ))}
          </div>

          <a
            href="/categories"
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white font-bold rounded-full hover:scale-110 transition-transform shadow-lg mb-28"
          >
            See All Categories
          </a>

          {/* About Snippet */}
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">
              About Us
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-400 mb-8 leading-relaxed">
              We’re a brand that believes in blending innovation with elegance.
              Our mission is to provide premium products that inspire your
              lifestyle.
            </p>
            <a
              href="/about"
              className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold rounded-full hover:scale-110 transition-transform shadow-lg"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section
        id="featured-products"
        className="py-32 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-50/40 via-purple-50/20 to-pink-50/40 dark:from-violet-950/20 dark:via-purple-950/10 dark:to-pink-950/20"></div>
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a855f7' fill-opacity='0.05'%3E%3Cpath d='M25 25h50v50H25z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-violet-100/80 to-purple-100/80 dark:from-violet-900/40 dark:to-purple-900/40 text-violet-700 dark:text-violet-300 rounded-full text-base font-bold mb-8 border border-violet-200/50 dark:border-violet-800/50 backdrop-blur-sm">
              <FiStar className="w-5 h-5" />
              Featured Collection
              <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></div>
            </div>

            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[0.9]">
              <span className="text-gray-900 dark:text-white">Trending</span>
              <span className="block text-transparent bg-gradient-to-r from-violet-600 via-purple-600 via-pink-600 to-rose-600 bg-clip-text animate-gradient-xy bg-[length:400%_400%] h-34">
                Right Now
              </span>
            </h2>

            <div className="max-w-4xl mx-auto">
              <p className="text-2xl text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                Hand-picked selections that define style and innovation.
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-500">
                Discover what's capturing hearts worldwide and setting new
                standards.
              </p>
            </div>
          </div>

          {/* Products Grid */}
          {featuredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                {featuredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <TiltProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* View All Button */}
              <div className="text-center">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white text-white dark:text-gray-900 font-black text-xl rounded-3xl hover:from-gray-800 hover:to-gray-700 dark:hover:from-gray-100 dark:hover:to-gray-200 transition-all duration-500 hover:scale-105 shadow-2xl hover:shadow-gray-500/30 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <span className="relative z-10">View All Products</span>
                  <FiArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-24">
              <div className="w-32 h-32 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
                <FiStar className="w-16 h-16 text-violet-600 dark:text-violet-400" />
              </div>
              <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-6">
                Loading Amazing Products
              </h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
                We're curating the perfect selection for you. Please wait a
                moment.
              </p>
            </div>
          )}
        </div>
      </section>
      {/* Newsletter Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/95 via-violet-900/90 to-pink-900/95"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/30 via-transparent to-rose-900/20"></div>
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='40' cy='40' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-violet-400/20 to-purple-600/20 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-pink-400/15 to-rose-600/25 rounded-full filter blur-3xl animate-float-delayed"></div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
              Stay Ahead of{" "}
              <span className="block text-transparent bg-gradient-to-r from-violet-300 via-pink-300 to-rose-300 bg-clip-text">
                Trends
              </span>
            </h2>
            <p className="text-2xl text-white/90 mb-16 max-w-3xl mx-auto leading-relaxed">
              Get exclusive access to new arrivals, special offers, and insider
              style tips that shape tomorrow's trends.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 max-w-2xl mx-auto mb-12">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-8 py-6 bg-white/15 backdrop-blur-2xl border border-white/30 rounded-3xl text-white text-lg placeholder-white/70 focus:outline-none focus:ring-4 focus:ring-violet-500/50 focus:border-violet-400 transition-all duration-300"
              />
              <button className="px-12 py-6 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white font-bold text-lg rounded-3xl hover:from-violet-500 hover:to-pink-500 transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-violet-500/40 group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span className="relative z-10">Subscribe</span>
              </button>
            </div>

            <p className="text-white/70 text-lg">
              Join 50,000+ fashion enthusiasts. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
