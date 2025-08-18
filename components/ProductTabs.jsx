// components/ProductTabs.jsx

"use client";

import { useState } from "react";

const TabButton = ({ label, isActive, onClick }) => {
  const activeClasses = "border-indigo-500 text-indigo-600";
  const inactiveClasses =
    "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300";

  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
        isActive ? activeClasses : inactiveClasses
      }`}
    >
      {label}
    </button>
  );
};

export default function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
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
            label="Reviews (3)"
            isActive={activeTab === "reviews"}
            onClick={() => setActiveTab("reviews")}
          />
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === "description" && (
          <div className="prose prose-sm sm:prose-base text-gray-600">
            <p>{product.description}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        )}
        {activeTab === "specs" && (
          <div className="text-sm text-gray-600">
            <ul className="list-disc list-inside space-y-2">
              <li>
                <strong>Dimensions:</strong> 10cm x 5cm x 2cm
              </li>
              <li>
                <strong>Weight:</strong> 250g
              </li>
              <li>
                <strong>Battery Life:</strong> 20 hours
              </li>
              <li>
                <strong>Connectivity:</strong> Bluetooth 5.2, USB-C
              </li>
            </ul>
          </div>
        )}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            {/* Sample Review */}
            <div className="border-b pb-4">
              <div className="flex items-center mb-2">
                {/* Stars would go here */}
                <p className="ml-2 font-semibold">Amazing Product!</p>
              </div>
              <p className="text-gray-600">
                This is the best gadget I've ever owned. The quality is
                top-notch and it exceeded all my expectations.
              </p>
              <p className="text-xs text-gray-400 mt-2">
                John D. - 2 weeks ago
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
