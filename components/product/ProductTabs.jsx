// components/ProductTabs.jsx

"use client";

import { useState } from "react";
import { FiStar } from "react-icons/fi";

const TabButton = ({ label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap py-4 px-3 text-sm font-semibold border-b-2 transition-all duration-300 ${
        isActive
          ? "border-gradient-to-r from-violet-500 via-purple-500 to-pink-500 text-white"
          : "border-transparent text-gray-300 hover:text-white hover:border-gray-400"
      }`}
    >
      {label}
    </button>
  );
};

const StarRating = ({ rating = 5 }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <FiStar
        key={i}
        className={`w-5 h-5 ${
          i < rating ? "text-yellow-400" : "text-gray-500"
        }`}
      />
    ))}
  </div>
);

export default function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="mt-10 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 text-white">
      {/* Tabs */}
      <div className="border-b border-white/30">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <TabButton
            label="Full Description"
            isActive={activeTab === "description"}
            onClick={() => setActiveTab("description")}
          />
          <TabButton
            label="Specifications"
            isActive={activeTab === "specs"}
            onClick={() => setActiveTab("specs")}
          />
          <TabButton
            label={`Reviews (${product.reviews?.length || 3})`}
            isActive={activeTab === "reviews"}
            onClick={() => setActiveTab("reviews")}
          />
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6 space-y-6">
        {activeTab === "description" && (
          <div className="prose prose-white sm:prose-base max-w-none">
            <p>{product.description}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        )}

        {activeTab === "specs" && (
          <div className="text-white text-base space-y-3">
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong className="text-violet-300">Dimensions:</strong> 10cm x
                5cm x 2cm
              </li>
              <li>
                <strong className="text-violet-300">Weight:</strong> 250g
              </li>
              <li>
                <strong className="text-violet-300">Battery Life:</strong> 20
                hours
              </li>
              <li>
                <strong className="text-violet-300">Connectivity:</strong>{" "}
                Bluetooth 5.2, USB-C
              </li>
            </ul>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-6">
            {/* Sample Review */}
            {[...Array(3)].map((_, i) => (
              <div key={i} className="border-b border-white/20 pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <StarRating rating={5} />
                  <p className="font-semibold text-white">Amazing Product!</p>
                </div>
                <p className="text-gray-200">
                  This is the best gadget I've ever owned. The quality is
                  top-notch and it exceeded all my expectations.
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  John D. - 2 weeks ago
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
