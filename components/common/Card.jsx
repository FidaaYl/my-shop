/**
 * Card Component - Flexible card container
 */

import { cn } from "../../lib/utils/helpers";

const Card = ({
  children,
  className,
  padding = "default",
  shadow = "default",
  hover = false,
}) => {
  const paddingClasses = {
    none: "",
    sm: "p-3",
    default: "p-4",
    lg: "p-6",
  };

  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    default: "shadow",
    lg: "shadow-lg",
  };

  return (
    <div
      className={cn(
        "bg-white rounded-lg border border-gray-200",
        paddingClasses[padding],
        shadowClasses[shadow],
        hover && "hover:shadow-md transition-shadow duration-200",
        className
      )}
    >
      {children}
    </div>
  );
};

// Card subcomponents
Card.Header = ({ children, className }) => (
  <div className={cn("border-b border-gray-200 pb-3 mb-4", className)}>
    {children}
  </div>
);

Card.Body = ({ children, className }) => (
  <div className={cn(className)}>{children}</div>
);

Card.Footer = ({ children, className }) => (
  <div className={cn("border-t border-gray-200 pt-3 mt-4", className)}>
    {children}
  </div>
);

export default Card;
