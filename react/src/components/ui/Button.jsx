import React from "react";

/**
 * Button Component
 * Strict variant system with proper focus states and accessibility
 *
 * Variants: primary, secondary, danger, ghost
 * Sizes: sm, md, lg
 */
const Button = ({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  className = "",
  onClick,
  type = "button",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-950 disabled:opacity-50 disabled:cursor-not-allowed gap-2";

  const variantClasses = {
    primary:
      "bg-neutral-50 text-neutral-950 hover:bg-neutral-200 focus:ring-neutral-50",
    secondary:
      "bg-neutral-800 text-neutral-50 border border-neutral-700 hover:bg-neutral-700 focus:ring-neutral-400",
    danger:
      "bg-red-600 text-neutral-50 hover:bg-red-700 focus:ring-red-500",
    ghost:
      "bg-transparent text-neutral-400 hover:text-neutral-50 hover:bg-neutral-800 focus:ring-neutral-400",
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm gap-1.5 rounded-xl",
    md: "px-4 py-2 text-sm gap-2 rounded-xl",
    lg: "px-6 py-3 text-base gap-2 rounded-xl",
  };

  const finalClasses = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.primary}
    ${sizeClasses[size] || sizeClasses.md}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `.trim();

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={finalClasses}
      {...props}
    >
      {loading && (
        <svg
          className="w-4 h-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}

      {children}
    </button>
  );
};

export default Button;