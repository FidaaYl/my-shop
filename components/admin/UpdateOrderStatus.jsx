// components/admin/UpdateOrderStatus.jsx
"use client";
import { useState, useTransition, useRef, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/common/Button"; // Using your existing Button component
import {
  FiCheck,
  FiClock,
  FiTruck,
  FiPackage,
  FiX,
  FiRotateCcw,
  FiChevronDown,
} from "react-icons/fi";

// Status configuration with icons and colors
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    icon: FiClock,
    color: "bg-yellow-100 text-yellow-800 border-yellow-200",
    darkColor:
      "dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800",
  },
  processing: {
    label: "Processing",
    icon: FiPackage,
    color: "bg-blue-100 text-blue-800 border-blue-200",
    darkColor: "dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800",
  },
  shipped: {
    label: "Shipped",
    icon: FiTruck,
    color: "bg-purple-100 text-purple-800 border-purple-200",
    darkColor:
      "dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800",
  },
  delivered: {
    label: "Delivered",
    icon: FiCheck,
    color: "bg-green-100 text-green-800 border-green-200",
    darkColor: "dark:bg-green-900/20 dark:text-green-400 dark:border-green-800",
  },
  cancelled: {
    label: "Cancelled",
    icon: FiX,
    color: "bg-red-100 text-red-800 border-red-200",
    darkColor: "dark:bg-red-900/20 dark:text-red-400 dark:border-red-800",
  },
  refunded: {
    label: "Refunded",
    icon: FiRotateCcw,
    color: "bg-gray-100 text-gray-800 border-gray-200",
    darkColor: "dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800",
  },
};

const ALL_STATUSES = Object.keys(STATUS_CONFIG);

export default function UpdateOrderStatus({ currentStatus, action }) {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleUpdate = () => {
    if (selectedStatus === currentStatus) {
      toast.info("Status is already set to this value.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await action(selectedStatus);
        if (result.success) {
          toast.success("Order status updated successfully!");
          setIsOpen(false);
        } else {
          toast.error(result.error || "Failed to update status.");
          setSelectedStatus(currentStatus);
        }
      } catch (error) {
        console.error("Error updating status:", error);
        toast.error("An unexpected error occurred.");
        setSelectedStatus(currentStatus);
      }
    });
  };

  const handleStatusSelect = (status) => {
    setSelectedStatus(status);
    setIsOpen(false);
  };

  const currentConfig =
    STATUS_CONFIG[selectedStatus] || STATUS_CONFIG[currentStatus];
  const CurrentIcon = currentConfig.icon;

  return (
    <div className="flex items-center gap-3">
      {/* Current Status Display */}
      <div
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium ${currentConfig.color} ${currentConfig.darkColor}`}
      >
        <CurrentIcon className="w-4 h-4" />
        {currentConfig.label}
      </div>

      {/* Status Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
          disabled={isPending}
        >
          Change Status
          <FiChevronDown
            className={`w-4 h-4 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 dark:bg-gray-800 dark:border-gray-700">
            <div className="p-1">
              {ALL_STATUSES.map((status) => {
                const config = STATUS_CONFIG[status];
                const Icon = config.icon;
                const isSelected = status === selectedStatus;
                const isCurrent = status === currentStatus;

                return (
                  <button
                    key={status}
                    onClick={() => handleStatusSelect(status)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-left text-sm rounded-md transition-colors ${
                      isSelected
                        ? "bg-blue-100 text-blue-900 dark:bg-blue-900/20 dark:text-blue-400"
                        : "hover:bg-gray-100 text-gray-700 dark:hover:bg-gray-700 dark:text-gray-300"
                    } ${isCurrent ? "opacity-60" : ""}`}
                    disabled={isCurrent}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{config.label}</span>
                    {isCurrent && (
                      <span className="text-xs text-gray-500 ml-auto">
                        (Current)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="border-t border-gray-200 p-2 dark:border-gray-700">
              <div className="flex gap-2">
                <Button
                  onClick={handleUpdate}
                  disabled={selectedStatus === currentStatus}
                  loading={isPending}
                  variant="default"
                  size="sm"
                  className="flex-1"
                >
                  Update
                </Button>
                <Button
                  onClick={() => {
                    setSelectedStatus(currentStatus);
                    setIsOpen(false);
                  }}
                  variant="outline"
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
