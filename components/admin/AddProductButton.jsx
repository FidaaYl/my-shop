// components/admin/AddProductButton.jsx
"use client";

import Link from "next/link";
import { Button } from "@/components/common/Button";
import { FiPlusCircle, FiPackage } from "react-icons/fi";

export default function AddProductButton({ className = "" }) {
  return (
    <Link href="/admin/products/new" className={className}>
      <Button className="relative group flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
        <div className="flex items-center gap-2">
          <div className="p-1 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">
            <FiPlusCircle className="h-4 w-4" />
          </div>
          <span className="font-semibold">Add New Product</span>
        </div>

        {/* Subtle animation effect */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 blur transition-opacity duration-300 -z-10"></div>
      </Button>
    </Link>
  );
}
