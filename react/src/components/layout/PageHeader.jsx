import React from "react";

/**
 * PageHeader
 * Standardized header for all pages
 * - title: text-3xl font-semibold tracking-tight
 * - description: text-sm text-neutral-400
 */
const PageHeader = ({ title, description, action }) => {
  return (
    <div className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-800">
      <div className="flex-1 min-w-0">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-50">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-sm text-neutral-400">{description}</p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
};

export default PageHeader;
