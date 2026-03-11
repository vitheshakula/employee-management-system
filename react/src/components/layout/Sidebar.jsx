import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getMenuItemsForUser } from "../../config/menuConfig";

/**
 * Sidebar Navigation Component
 * - Uses neutral palette (neutral-950, neutral-800, neutral-400)
 * - Active state: bg-neutral-800 + left border indicator
 * - Consistent spacing with 8px rhythm
 */
const Sidebar = ({ userRoles }) => {
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(() => {
    const saved = localStorage.getItem("sidebarOpen");
    return saved !== null ? JSON.parse(saved) : true;
  });

  const toggleSidebar = () => {
    setIsOpen((prev) => {
      const next = !prev;
      localStorage.setItem("sidebarOpen", JSON.stringify(next));
      // Dispatch custom event to notify MainLayout
      window.dispatchEvent(new Event("sidebarToggle"));
      return next;
    });
  };

  const menuItems = getMenuItemsForUser(userRoles || []);

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <aside
      className={`
        ${isOpen ? "w-64" : "w-20"}
        bg-neutral-900
        border-r border-neutral-800
        flex flex-col
        min-h-screen
        h-screen
        fixed top-0 left-0 z-40
        transition-all duration-300
        overflow-y-auto
      `}
    >
      {/* Logo Section */}
      <div className="px-6 py-6 border-b border-neutral-800 flex items-center justify-center">
        <Link to="/dashboard" className="flex items-center justify-center gap-2">
          <div className="text-2xl font-bold tracking-tight">
            <span className="text-neutral-50">E</span>
            <span className="text-neutral-400">M</span>
          </div>
          {isOpen && (
            <span className="text-xs font-medium text-neutral-400 whitespace-nowrap">
              System
            </span>
          )}
        </Link>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`
              flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-150 font-medium text-sm justify-center
              ${isOpen ? "justify-start" : "justify-center"}
              ${
                isActive(item.path)
                  ? "bg-neutral-800 text-neutral-50 border-l-2 border-neutral-50"
                  : "text-neutral-400 hover:text-neutral-50 hover:bg-neutral-800/50"
              }
            `}
            title={!isOpen ? item.label : ""}
          >
            <span className="text-lg flex-shrink-0">{item.icon || "•"}</span>
            {isOpen && (
              <span className="font-medium text-sm whitespace-nowrap">
                {item.label}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Toggle Button */}
      <div className="p-3 border-t border-neutral-800">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center p-2 rounded-xl text-neutral-400 hover:bg-neutral-800 hover:text-neutral-50 transition-colors"
          title={isOpen ? "Collapse" : "Expand"}
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? "←" : "→"}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
