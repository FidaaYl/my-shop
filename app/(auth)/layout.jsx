// app/(auth)/layout.jsx

import Link from "next/link";

export default function AuthLayout({ children }) {
  // This layout will have no main header or footer, creating a focused experience.
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      {/* A simple logo link to return to the homepage */}
      <div className="mb-8">
        <Link href="/" className="group flex items-center space-x-3">
          <div className="relative w-12 h-12 bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-2xl">M</span>
          </div>
          <span className="text-3xl font-black text-gray-900 dark:text-white">
            MY-SHOP
          </span>
        </Link>
      </div>

      <main>
        {children}{" "}
        {/* This will render your LoginPage or RegisterPage content */}
      </main>
    </div>
  );
}
