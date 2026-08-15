// app/not-found.jsx

import Link from "next/link";
import { FiHome } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-gradient-to-r from-violet-600/20 to-pink-600/20 rounded-full filter blur-3xl animate-float"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-2/3 w-[50rem] h-[50rem] bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-full filter blur-3xl animate-float-slow"></div>

      <div className="relative z-10">
        <h1 className="text-8xl md:text-[12rem] font-black tracking-tighter leading-none">
          <span className="text-transparent bg-gradient-to-r from-violet-500 via-pink-500 to-rose-500 bg-clip-text">
            404
          </span>
        </h1>
        <h2 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
          Page Not Found
        </h2>
        <p className="mt-4 max-w-md mx-auto text-lg text-gray-600 dark:text-gray-400">
          Sorry, we couldn’t find the page you’re looking for. It might have
          been moved or deleted.
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white font-bold text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-violet-500/40"
          >
            <FiHome className="w-5 h-5 transition-transform group-hover:-rotate-12" />
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
}
