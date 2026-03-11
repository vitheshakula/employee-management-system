import React from "react";

/**
 * Section
 * Vertical spacing container with optional heading
 * Uses 6 spacing (24px) consistently
 */
const Section = ({ title, children, className = "" }) => {
  return (
    <section className={`space-y-4 ${className}`}>
      {title && (
        <h2 className="text-lg font-semibold text-neutral-50">{title}</h2>
      )}
      {children}
    </section>
  );
};

export default Section;
