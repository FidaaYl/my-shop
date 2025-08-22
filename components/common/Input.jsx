// components/common/Input.jsx
"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/helpers";
import { FiAlertCircle } from "react-icons/fi";

const Input = forwardRef(
  (
    { className, type = "text", label, id, error, icon: Icon, ...props },
    ref
  ) => {
    return (
      <div className="w-full space-y-2">
        {label && (
          <label
            htmlFor={id || props.name}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Icon className="h-5 w-5 text-gray-400" />
            </div>
          )}
          <input
            id={id || props.name}
            type={type}
            className={cn(
              "block w-full py-3 border rounded-xl bg-white dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200",
              Icon ? "pl-12 pr-4" : "px-4",
              error
                ? "border-red-300 dark:border-red-600"
                : "border-gray-300 dark:border-gray-600",
              className
            )}
            ref={ref}
            {...props}
          />
        </div>
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1 mt-1">
            <FiAlertCircle className="h-4 w-4" />
            {error.message}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
export { Input };
