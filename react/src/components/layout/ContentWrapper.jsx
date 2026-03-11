import React from "react";

/**
 * ContentWrapper
 * Main container for page content
 * Provides consistent padding and max-width
 */
const ContentWrapper = ({ children, className = "" }) => {
  return (
    <div className={`w-full mx-auto px-6 py-8 max-w-7xl ${className}`}>
      {children}
    </div>
  );
};

export default ContentWrapper;
