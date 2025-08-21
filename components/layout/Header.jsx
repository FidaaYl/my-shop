// components/layout/Navbar.jsx
import Link from "next/link";
import { FiSearch } from "react-icons/fi";
import { NavbarActions } from "./NavigationActions.jsx"; // The new client part

export default function Navbar() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-sm bg-white/60 dark:bg-gray-900/60">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30"></div>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link
              href="/"
              className="group flex items-center space-x-3 relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-full blur-lg opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative w-10 h-10 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-black text-xl">M</span>
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="text-2xl font-black bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  MY-SHOP
                </span>
                <div className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
                  Premium Store
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center space-x-1">
              <Link
                href="/"
                className="relative group px-4 py-2 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Home
              </Link>
              <Link
                href="/products"
                className="relative group px-4 py-2 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Products
              </Link>
              <Link
                href="/categories"
                className="relative group px-4 py-2 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Categories
              </Link>
              <Link
                href="/about"
                className="relative group px-4 py-2 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                About
              </Link>
            </nav>

            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full group">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-purple-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-12 pr-4 py-3 bg-gray-100/80 dark:bg-gray-800/80 border-0 rounded-2xl text-sm"
                />
              </div>
            </div>

            <NavbarActions />
          </div>
        </div>
      </header>
      <div className="h-20"></div> {/* Spacer for fixed header */}
    </>
  );
}
