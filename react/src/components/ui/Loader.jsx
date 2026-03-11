import React from "react";

/**
 * Loader Component
 * Neutral palette spinner with proper sizing
 *
 * Sizes: sm, md, lg
 */
const Loader = ({ size = "md", fullScreen = false }) => {
  const sizeClasses = {
    sm: "w-5 h-5 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-14 h-14 border-3",
  };

  const spinner = (
    <div
      className={`${sizeClasses[size] || sizeClasses.md} animate-spin rounded-full border-neutral-700 border-t-neutral-50`}
      role="status"
      aria-label="Loading"
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-neutral-950/70 z-50" role="status">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default Loader;