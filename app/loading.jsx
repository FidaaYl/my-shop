"use client";

export default function Loading() {
  const SkeletonCard = ({ delay = 0 }) => (
    <div
      className="group relative rounded-3xl overflow-hidden bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-white/20 dark:border-gray-800/50 shadow-xl animate-pulse"
      style={{ animationDelay: `${delay}ms`, animationDuration: "2s" }}
    >
      {/* Image Skeleton */}
      <div className="aspect-square relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 animate-shimmer bg-[length:200%_200%]"></div>

        {/* Floating Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-6 left-6 w-3 h-3 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse"></div>
          <div className="absolute bottom-8 right-8 w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse delay-1000"></div>
        </div>

        {/* Badge Skeletons */}
        <div className="absolute top-4 left-4 space-y-2">
          <div className="w-16 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
        </div>

        {/* Heart Button Skeleton */}
        <div className="absolute top-4 right-4 w-11 h-11 bg-gray-300 dark:bg-gray-600 rounded-2xl"></div>
      </div>

      {/* Content Skeleton */}
      <div className="p-6 space-y-4">
        {/* Category */}
        <div className="w-20 h-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>

        {/* Title */}
        <div className="space-y-2">
          <div className="w-full h-5 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="w-3/4 h-5 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-sm"
              ></div>
            ))}
          </div>
          <div className="w-8 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="w-12 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <div className="w-16 h-7 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
          <div className="w-12 h-4 bg-gray-300 dark:bg-gray-600 rounded line-through"></div>
          <div className="w-20 h-5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
        </div>

        {/* Trust indicators */}
        <div className="flex justify-between pt-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            <div className="w-16 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
            <div className="w-20 h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        </div>
      </div>

      {/* Shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
    </div>
  );

  const HeroSkeleton = () => (
    <div className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 animate-pulse"></div>

      {/* Floating orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gray-300 dark:bg-gray-600 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gray-300 dark:bg-gray-600 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content skeleton */}
      <div className="relative z-10 text-center space-y-6 max-w-4xl mx-auto px-4">
        {/* Title skeleton */}
        <div className="space-y-4">
          <div className="h-16 md:h-24 lg:h-32 bg-gray-300 dark:bg-gray-600 rounded-2xl mx-auto animate-pulse"></div>
          <div className="h-12 md:h-16 bg-gray-300 dark:bg-gray-600 rounded-2xl w-3/4 mx-auto animate-pulse delay-200"></div>
        </div>

        {/* Subtitle skeleton */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded-lg animate-pulse delay-300"></div>
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded-lg w-4/5 mx-auto animate-pulse delay-400"></div>
        </div>

        {/* Button skeleton */}
        <div className="h-14 w-48 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto animate-pulse delay-500"></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-rose-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Hero Section Skeleton */}
      <HeroSkeleton />

      {/* Products Section */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4">
          {/* Section Header Skeleton */}
          <div className="text-center mb-16 space-y-6">
            <div className="h-12 md:h-16 bg-gray-300 dark:bg-gray-600 rounded-2xl max-w-md mx-auto animate-pulse"></div>
            <div className="space-y-3 max-w-2xl mx-auto">
              <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded-lg animate-pulse delay-200"></div>
              <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded-lg w-3/4 mx-auto animate-pulse delay-300"></div>
            </div>
          </div>

          {/* Product Grid Skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, index) => (
              <SkeletonCard key={index} delay={index * 100} />
            ))}
          </div>

          {/* Load More Button Skeleton */}
          <div className="text-center mt-16">
            <div className="h-14 w-40 bg-gray-300 dark:bg-gray-600 rounded-2xl mx-auto animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Loading Indicator */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700 border-t-purple-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-pink-500 rounded-full animate-spin animate-reverse delay-150"></div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        @keyframes reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        .animate-shimmer {
          animation: shimmer 3s infinite linear;
        }

        .animate-reverse {
          animation: reverse 1s infinite linear;
        }
      `}</style>
    </div>
  );
}
