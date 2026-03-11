import React from "react";

/**
 * Card Component
 * Neutral SaaS style with strict design system
 *
 * - Background: neutral-800
 * - Border: neutral-800
 * - Radius: rounded-xl or rounded-2xl
 */
const Card = ({
  children,
  className = "",
  hover = true,
  clickable = false,
  onClick,
  variant = "default",
  ...props
}) => {
  const variants = {
    default:
      "bg-neutral-800 border border-neutral-800 rounded-2xl p-6 transition-all duration-200",
    compact:
      "bg-neutral-800 border border-neutral-800 rounded-xl p-4 transition-all duration-200",
    elevated:
      "bg-neutral-800 border border-neutral-800 rounded-2xl p-6 transition-all duration-200 shadow-lg",
  };

  const baseClasses = variants[variant] || variants.default;

  const hoverClasses =
    hover || clickable
      ? "hover:border-neutral-700 hover:bg-neutral-700/50"
      : "";

  const cursorClasses = clickable ? "cursor-pointer" : "";

  return (
    <div
      className={`${baseClasses} ${hoverClasses} ${cursorClasses} ${className}`}
      onClick={onClick}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;