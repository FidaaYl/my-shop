// app/error.jsx
"use client"; // Error components must be Client Components

import { useEffect } from "react";
import { FiAlertTriangle, FiRefreshCw, FiHome } from "react-icons/fi";
import { Button } from "@/components/common/Button";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service like Sentry or LogRocket
    console.error(error);
  }, [error]);

  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-full filter blur-3xl animate-float"></div>

      <div className="relative z-10">
        <div className="w-20 h-20 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiAlertTriangle className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Oops! Something Went Wrong
        </h2>
        <p className="mt-4 max-w-md mx-auto text-lg text-gray-600 dark:text-gray-400">
          An unexpected error occurred. Please try again or return to the
          homepage.
        </p>

        {/* For developers, show the error message in development mode */}
        {process.env.NODE_ENV === "development" && (
          <pre className="mt-4 text-left bg-gray-100 dark:bg-gray-800 p-4 rounded-md text-sm text-red-500 overflow-auto">
            {error.message}
          </pre>
        )}

        <div className="mt-10 flex items-center justify-center gap-4">
          <Button
            onClick={() => reset()} // Attempt to re-render the segment
            size="lg"
            className="flex items-center gap-2"
          >
            <FiRefreshCw className="w-4 h-4" />
            Try Again
          </Button>
          <Link href="/">
            <Button
              variant="outline"
              size="lg"
              className="flex items-center gap-2"
            >
              <FiHome className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
