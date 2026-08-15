/**
 * Alert Component - Notification/Alert messages
 */

import { cn } from "../../lib/utils/helpers";

const Alert = ({ variant = "info", title, children, onClose, className }) => {
  const variants = {
    success: "bg-green-50 text-green-800 border-green-200",
    error: "bg-red-50 text-red-800 border-red-200",
    warning: "bg-yellow-50 text-yellow-800 border-yellow-200",
    info: "bg-blue-50 text-blue-800 border-blue-200",
  };

  const icons = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ",
  };

  return (
    <div
      className={cn(
        "border rounded-md p-4 relative",
        variants[variant],
        className
      )}
    >
      <div className="flex">
        <div className="flex-shrink-0">
          <span className="font-medium">{icons[variant]}</span>
        </div>
        <div className="ml-3 flex-1">
          {title && <h4 className="text-sm font-medium mb-1">{title}</h4>}
          <div className="text-sm">{children}</div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto -mx-1.5 -my-1.5 rounded-md p-1.5 hover:bg-black/10"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
