import React from "react";

/**
 * Badge Component
 * Strict variant system using neutral palette ONLY
 *
 * Variants: neutral, primary, secondary, danger
 * Sizes: sm, md, lg
 */
const Badge = ({
  children,
  variant = "neutral",
  size = "md",
  className = "",
  icon,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium rounded-xl whitespace-nowrap transition-colors gap-1";

  const variantClasses = {
    neutral:
      "bg-neutral-800 text-neutral-400 border border-neutral-700",
    primary:
      "bg-neutral-900 text-neutral-50 border border-neutral-800",
    secondary:
      "bg-neutral-800 text-neutral-200 border border-neutral-700",
    danger:
      "bg-red-900/30 text-red-300 border border-red-800/30",
  };

  const sizeClasses = {
    sm: "px-2 py-1 text-xs gap-1",
    md: "px-3 py-1.5 text-sm gap-1.5",
    lg: "px-4 py-2 text-base gap-2",
  };

  const finalClasses = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.neutral}
    ${sizeClasses[size] || sizeClasses.md}
    ${className}
  `.trim();

  return (
    <span className={finalClasses} {...props}>
      {icon && <span className="flex-shrink-0 w-4 h-4">{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
