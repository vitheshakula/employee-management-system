import React from "react";
import Card from "./Card";

/**
 * Table Component
 * Modern SaaS table with strict design system
 *
 * - Headings: text-xs uppercase font-semibold text-neutral-400
 * - Rows: text-sm text-neutral-50
 * - Hover: bg-neutral-700/30
 * - Borders: neutral-700
 */
const Table = ({
  headings = [],
  rows = [],
  onRowClick,
  className = "",
  striped = true,
  loading = false,
  emptyText = "No data available",
}) => {
  if (loading) {
    return (
      <Card className="text-center py-12">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-neutral-700 border-t-neutral-50"/>
        </div>
        <p className="text-neutral-400 mt-4">Loading...</p>
      </Card>
    );
  }

  if (!rows || rows.length === 0) {
    return (
      <Card className="text-center py-12">
        <p className="text-neutral-400">{emptyText}</p>
      </Card>
    );
  }

  return (
    <Card className={`p-0 overflow-hidden ${className}`} variant="compact">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-700 bg-neutral-900">
              {headings.map((heading, idx) => (
                <th
                  key={idx}
                  className="text-left px-6 py-3 font-semibold text-xs uppercase tracking-wide text-neutral-400 whitespace-nowrap"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-700">
            {rows.map((row, idx) => (
              <tr
                key={row.id || idx}
                className={`
                  transition-colors duration-150
                  ${
                    onRowClick
                      ? "cursor-pointer hover:bg-neutral-700/30"
                      : "hover:bg-neutral-700/30"
                  }
                `}
                onClick={onRowClick ? () => onRowClick(row, idx) : undefined}
                role={onRowClick ? "button" : undefined}
                tabIndex={onRowClick ? 0 : undefined}
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className="px-6 py-4 text-neutral-50 whitespace-nowrap"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default Table;