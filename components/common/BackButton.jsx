// components/common/BackButton.jsx

"use client";

import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/common/Button"; // Use your existing Button component

/**
 * A client-side component that renders a button to navigate back to the previous page.
 * @param {object} props - The component props.
 * @param {string} [props.children='Go Back'] - The text to display on the button.
 * @param {string} [props.className] - Additional classes for the button.
 */
export default function BackButton({ children = "Go Back", className = "" }) {
  const router = useRouter();

  // The router.back() function is equivalent to the browser's back button.
  const handleClick = () => {
    router.back();
  };

  return (
    <Button
      variant="secondary" // Or another appropriate variant from your Button component
      onClick={handleClick}
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <FiArrowLeft className="h-4 w-4" />
      <span>{children}</span>
    </Button>
  );
}
